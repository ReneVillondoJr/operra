import 'package:material_ui/material_ui.dart';

import '../../domain/entities/assistant_configuration.dart';
import '../../domain/repositories/assistant_repository.dart';
import '../widgets/setup_steps/assistant_behavior_step.dart';
import '../widgets/setup_steps/assistant_handoff_step.dart';
import '../widgets/setup_steps/assistant_profile_step.dart';
import '../widgets/setup_steps/assistant_review_step.dart';
import '../widgets/setup_steps/assistant_sources_step.dart';

class CreateAssistantPage extends StatefulWidget {
  const CreateAssistantPage({required this.repository, super.key});

  final AssistantRepository repository;

  @override
  State<CreateAssistantPage> createState() => _CreateAssistantPageState();
}

class _CreateAssistantPageState extends State<CreateAssistantPage> {
  static const _stepNames = [
    'Assistant profile',
    'Knowledge sources',
    'Answer behavior',
    'Human handoff',
    'Review',
  ];

  static const _stepTitles = [
    'Who is this assistant?',
    'What can it use to answer?',
    'How should it respond?',
    'When should your team step in?',
    'Review your setup',
  ];

  static const _stepDescriptions = [
    'Give it a clear role and a welcoming first message.',
    'Choose the approved content it can rely on.',
    'Set response guidance and what to say when it is unsure.',
    'Define when and where to hand a conversation to a person.',
    'Confirm the details before saving this assistant.',
  ];

  final _draft = AssistantDraft();
  int _step = 0;
  String? _error;
  bool _isSaving = false;
  AssistantConfiguration? _savedAssistant;

  void _onDraftChanged() {
    setState(() => _error = null);
  }

  String? _validateStep() {
    if (_step == 0 &&
        (_draft.name.trim().isEmpty ||
            _draft.purpose.trim().isEmpty ||
            _draft.greeting.trim().isEmpty)) {
      return 'Add a name, purpose, and opening greeting to continue.';
    }
    if (_step == 1) {
      if (!_draft.useKnowledgeBase && !_draft.useWebsite) {
        return 'Choose at least one source for trusted answers.';
      }
      if (_draft.useWebsite && !_isValidHttpUrl(_draft.websiteUrl)) {
        return 'Enter a valid website URL beginning with http:// or https://.';
      }
    }
    if (_step == 2 &&
        (_draft.instructions.trim().isEmpty ||
            _draft.fallbackMessage.trim().isEmpty)) {
      return 'Add answer instructions and a fallback message to continue.';
    }
    if (_step == 3 &&
        _draft.handoffTriggers.isNotEmpty &&
        !_isValidEmail(_draft.handoffEmail)) {
      return 'Enter a valid team email for handoffs, or turn off all handoff triggers.';
    }
    return null;
  }

  void _continue() {
    final validationError = _validateStep();
    if (validationError != null) {
      setState(() => _error = validationError);
      return;
    }
    setState(() {
      _error = null;
      _step++;
    });
  }

  void _back() {
    if (_step == 0) return;
    setState(() {
      _error = null;
      _step--;
    });
  }

  Future<void> _save() async {
    setState(() {
      _isSaving = true;
      _error = null;
    });
    final assistant = _draft.toConfiguration();
    try {
      await widget.repository.saveAssistant(assistant);
      if (!mounted) return;
      setState(() {
        _savedAssistant = assistant;
        _isSaving = false;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _error = 'Could not save assistant: $error';
        _isSaving = false;
      });
    }
  }

  void _createAnother() {
    setState(() {
      _savedAssistant = null;
      _error = null;
      _step = 0;
      _draft
        ..name = ''
        ..purpose = ''
        ..greeting = ''
        ..language = 'English'
        ..tone = AssistantTone.friendly
        ..useKnowledgeBase = true
        ..useWebsite = false
        ..websiteUrl = ''
        ..instructions = ''
        ..responseLength = AssistantResponseLength.balanced
        ..citeSources = true
        ..fallbackMessage = ''
        ..handoffTriggers = [
          AssistantHandoffTrigger.noTrustedAnswer,
          AssistantHandoffTrigger.customerAsksForPerson,
        ]
        ..handoffEmail = '';
    });
  }

  @override
  Widget build(BuildContext context) {
    final savedAssistant = _savedAssistant;
    if (savedAssistant != null) {
      return _buildSuccess(savedAssistant);
    }

    return Scaffold(
      appBar: AppBar(title: const Text('Create AI assistant')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
        children: [
          TextButton.icon(
            onPressed: () => Navigator.of(context).maybePop(),
            icon: const Icon(Icons.arrow_back),
            label: const Text('Back to AI assistant'),
            style: TextButton.styleFrom(alignment: Alignment.centerLeft),
          ),
          const SizedBox(height: 8),
          Text(
            'ASSISTANT SETUP',
            style: Theme.of(context).textTheme.labelSmall?.copyWith(
                  color: Theme.of(context).colorScheme.primary,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1,
                ),
          ),
          const SizedBox(height: 6),
          Text(
            'Create your AI assistant',
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 4),
          Text(
            'Answer a few questions to define how it helps customers. Review the setup before saving.',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
          const SizedBox(height: 18),
          _buildProgress(context),
          const SizedBox(height: 14),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(
                        Icons.smart_toy_outlined,
                        color: Theme.of(context).colorScheme.primary,
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              _stepTitles[_step],
                              style: Theme.of(context).textTheme.titleMedium,
                            ),
                            const SizedBox(height: 3),
                            Text(
                              _stepDescriptions[_step],
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 18),
                  _buildCurrentStep(),
                  if (_error != null) ...[
                    const SizedBox(height: 12),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Theme.of(context)
                            .colorScheme
                            .errorContainer
                            .withValues(alpha: 0.5),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        _error!,
                        style: TextStyle(
                          color: Theme.of(context).colorScheme.onErrorContainer,
                        ),
                      ),
                    ),
                  ],
                  const SizedBox(height: 20),
                  const Divider(),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: _step == 0 ? null : _back,
                          icon: const Icon(Icons.arrow_back),
                          label: const Text('Back'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: _step < _stepNames.length - 1
                            ? FilledButton.icon(
                                onPressed: _continue,
                                iconAlignment: IconAlignment.end,
                                icon: const Icon(Icons.arrow_forward),
                                label: const Text('Continue'),
                              )
                            : FilledButton.icon(
                                onPressed: _isSaving ? null : _save,
                                icon: _isSaving
                                    ? const SizedBox(
                                        width: 18,
                                        height: 18,
                                        child: CircularProgressIndicator(
                                          strokeWidth: 2,
                                        ),
                                      )
                                    : const Icon(Icons.check),
                                label: Text(
                                  _isSaving ? 'Saving...' : 'Save assistant',
                                ),
                              ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          Text(
            'Setup is stored on this device. No live AI connection is made yet.',
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.bodySmall,
          ),
        ],
      ),
    );
  }

  Widget _buildProgress(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                'Step ${_step + 1} of ${_stepNames.length}',
                style: Theme.of(context).textTheme.labelLarge,
              ),
            ),
            Text(
              _stepNames[_step],
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ],
        ),
        const SizedBox(height: 8),
        LinearProgressIndicator(value: (_step + 1) / _stepNames.length),
        const SizedBox(height: 10),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: List.generate(
              _stepNames.length,
              (index) => Padding(
                padding: const EdgeInsets.only(right: 6),
                child: Chip(
                  avatar: CircleAvatar(
                    child: Text('${index + 1}'),
                  ),
                  label: Text(_stepNames[index]),
                  backgroundColor: index == _step
                      ? Theme.of(context).colorScheme.primaryContainer
                      : null,
                  visualDensity: VisualDensity.compact,
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildCurrentStep() {
    return switch (_step) {
      0 => AssistantProfileStep(
          draft: _draft,
          onChanged: _onDraftChanged,
        ),
      1 => AssistantSourcesStep(
          draft: _draft,
          onChanged: _onDraftChanged,
        ),
      2 => AssistantBehaviorStep(
          draft: _draft,
          onChanged: _onDraftChanged,
        ),
      3 => AssistantHandoffStep(
          draft: _draft,
          onChanged: _onDraftChanged,
        ),
      _ => AssistantReviewStep(draft: _draft),
    };
  }

  Widget _buildSuccess(AssistantConfiguration assistant) {
    return Scaffold(
      appBar: AppBar(title: const Text('Assistant saved')),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                Icons.check_circle_outline,
                size: 56,
                color: Theme.of(context).colorScheme.primary,
              ),
              const SizedBox(height: 16),
              Text(
                'ASSISTANT SAVED',
                style: Theme.of(context).textTheme.labelLarge?.copyWith(
                      color: Theme.of(context).colorScheme.primary,
                      letterSpacing: 1,
                    ),
              ),
              const SizedBox(height: 8),
              Text(
                '${assistant.name} is ready',
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.headlineSmall,
              ),
              const SizedBox(height: 8),
              Text(
                'Your setup is saved on this device. Connect it to a live channel when an assistant service is available.',
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.bodyMedium,
              ),
              const SizedBox(height: 20),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: () => Navigator.of(context).pop(true),
                  child: const Text('Back to AI assistant'),
                ),
              ),
              const SizedBox(height: 8),
              TextButton(
                onPressed: _createAnother,
                child: const Text('Create another'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  bool _isValidHttpUrl(String value) {
    final uri = Uri.tryParse(value);
    return uri != null &&
        uri.hasAuthority &&
        (uri.scheme == 'http' || uri.scheme == 'https');
  }

  bool _isValidEmail(String value) {
    return RegExp(r'^[^\s@]+@[^\s@]+\.[^\s@]+$').hasMatch(value);
  }
}
