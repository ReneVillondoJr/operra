import 'package:material_ui/material_ui.dart';

import '../../domain/entities/assistant_configuration.dart';
import '../../domain/repositories/assistant_repository.dart';
import '../controllers/assistant_controller.dart';
import '../widgets/assistant_list_item.dart';
import '../widgets/assistant_setup_card.dart';
import 'create_assistant_page.dart';

class AiAssistantPage extends StatefulWidget {
  const AiAssistantPage({required this.repository, super.key});

  final AssistantRepository repository;

  @override
  State<AiAssistantPage> createState() => _AiAssistantPageState();
}

class _AiAssistantPageState extends State<AiAssistantPage> {
  late final AssistantController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AssistantController(repository: widget.repository)..load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _openCreateAssistant() async {
    final saved = await Navigator.of(context).push<bool>(
      MaterialPageRoute(
        builder: (_) => CreateAssistantPage(repository: widget.repository),
      ),
    );
    if (!mounted || saved != true) return;
    await _controller.load();
  }

  Future<void> _changeStatus(
    AssistantConfiguration assistant,
    AssistantStatus status,
  ) async {
    try {
      await _controller.setAssistantStatus(assistant, status);
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not update assistant: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) => Scaffold(
        appBar: AppBar(title: const Text('AI assistant')),
        body: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    if (_controller.isLoading && _controller.assistants.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_controller.errorMessage != null && _controller.assistants.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                _controller.errorMessage!,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: _controller.load,
                child: const Text('Try again'),
              ),
            ],
          ),
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: _controller.load,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
        children: [
          Text(
            'TEAM TOOLS',
            style: Theme.of(context).textTheme.labelSmall?.copyWith(
                  color: Theme.of(context).colorScheme.primary,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1,
                ),
          ),
          const SizedBox(height: 6),
          Text(
            'AI assistant',
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 4),
          Text(
            'Give customers useful answers from approved support content.',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
          const SizedBox(height: 18),
          AssistantSetupCard(onCreate: _openCreateAssistant),
          const SizedBox(height: 22),
          Row(
            children: [
              Expanded(
                child: Text(
                  'Your assistants',
                  style: Theme.of(context).textTheme.titleMedium,
                ),
              ),
              Text(
                '${_controller.assistants.length}',
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (_controller.assistants.isEmpty)
            const Card(
              child: Padding(
                padding: EdgeInsets.all(18),
                child: Text(
                  'No assistants yet. Start the guided setup to create one.',
                  textAlign: TextAlign.center,
                ),
              ),
            )
          else
            ..._controller.assistants.map(
              (assistant) => AssistantListItem(
                assistant: assistant,
                onStatusChanged: (status) =>
                    _changeStatus(assistant, status),
              ),
            ),
          const SizedBox(height: 8),
          Text(
            'Assistant setups are saved on this device. They are not connected to a live AI service.',
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.bodySmall,
          ),
        ],
      ),
    );
  }
}
