import 'package:material_ui/material_ui.dart';

import '../../domain/entities/assistant_configuration.dart';

class AssistantListItem extends StatelessWidget {
  const AssistantListItem({
    required this.assistant,
    required this.onStatusChanged,
    super.key,
  });

  final AssistantConfiguration assistant;
  final ValueChanged<AssistantStatus> onStatusChanged;

  @override
  Widget build(BuildContext context) {
    final isActive = assistant.status == AssistantStatus.active;
    return Card(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.only(top: 7),
              child: Icon(
                Icons.circle,
                size: 10,
                color: isActive ? const Color(0xFF2EAA6B) : Colors.blueGrey,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Wrap(
                    spacing: 8,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      Text(
                        assistant.name,
                        style: Theme.of(context).textTheme.titleSmall,
                      ),
                      _StatusBadge(status: assistant.status),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${assistant.tone.label} tone · ${assistant.language} · ${assistant.responseLength.label} answers',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const SizedBox(height: 6),
                  Text(
                    assistant.purpose,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ],
              ),
            ),
            const SizedBox(width: 4),
            Switch(
              value: isActive,
              onChanged: (enabled) => onStatusChanged(
                enabled ? AssistantStatus.active : AssistantStatus.draft,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  const _StatusBadge({required this.status});

  final AssistantStatus status;

  @override
  Widget build(BuildContext context) {
    final active = status == AssistantStatus.active;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFE7F6ED) : const Color(0xFFF0F1F4),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        status.label,
        style: TextStyle(
          color: active ? const Color(0xFF237345) : Colors.blueGrey,
          fontSize: 11,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}
