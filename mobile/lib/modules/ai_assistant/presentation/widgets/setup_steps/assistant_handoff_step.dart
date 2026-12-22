import 'package:material_ui/material_ui.dart';

import '../../../domain/entities/assistant_configuration.dart';

class AssistantHandoffStep extends StatelessWidget {
  const AssistantHandoffStep({
    required this.draft,
    required this.onChanged,
    super.key,
  });

  final AssistantDraft draft;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Choose when a teammate should take over. Leave every option unchecked to keep the assistant informational only.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 8),
        ...AssistantHandoffTrigger.values.map(
          (trigger) => CheckboxListTile(
            contentPadding: EdgeInsets.zero,
            value: draft.handoffTriggers.contains(trigger),
            onChanged: (selected) {
              final triggers = [...draft.handoffTriggers];
              if (selected == true) {
                triggers.add(trigger);
              } else {
                triggers.remove(trigger);
              }
              draft.handoffTriggers = triggers;
              onChanged();
            },
            title: Text(trigger.label),
            controlAffinity: ListTileControlAffinity.leading,
          ),
        ),
        if (draft.handoffTriggers.isNotEmpty) ...[
          const SizedBox(height: 8),
          TextFormField(
            initialValue: draft.handoffEmail,
            keyboardType: TextInputType.emailAddress,
            textCapitalization: TextCapitalization.none,
            decoration: const InputDecoration(
              labelText: 'Team handoff email',
              helperText:
                  'This address is shown in the handoff setup; no email is sent in this demo.',
              hintText: 'support@example.com',
            ),
            onChanged: (value) {
              draft.handoffEmail = value;
              onChanged();
            },
          ),
        ],
      ],
    );
  }
}
