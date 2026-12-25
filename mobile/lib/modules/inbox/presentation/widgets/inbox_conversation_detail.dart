import 'package:material_ui/material_ui.dart';

import '../../../dashboard/presentation/widgets/dashboard_avatar.dart';
import '../../domain/entities/inbox_conversation.dart';

class InboxConversationDetail extends StatefulWidget {
  const InboxConversationDetail({
    required this.conversation,
    required this.onToggleAssignment,
    required this.onToggleResolved,
    required this.onSendReply,
    super.key,
  });

  final InboxConversation conversation;
  final VoidCallback onToggleAssignment;
  final VoidCallback onToggleResolved;
  final ValueChanged<String> onSendReply;

  @override
  State<InboxConversationDetail> createState() =>
      _InboxConversationDetailState();
}

class _InboxConversationDetailState extends State<InboxConversationDetail> {
  final _replyController = TextEditingController();

  @override
  void dispose() {
    _replyController.dispose();
    super.dispose();
  }

  void _sendReply() {
    final content = _replyController.text.trim();
    if (content.isEmpty || widget.conversation.resolved) return;
    widget.onSendReply(content);
    _replyController.clear();
  }

  @override
  Widget build(BuildContext context) {
    final conversation = widget.conversation;
    final ticket = conversation.ticket;
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 8, 4, 8),
          child: Row(
            children: [
              DashboardAvatar(
                initials: ticket.initials,
                tone: ticket.tone,
                size: 40,
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      ticket.name,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                    Text(
                      '${ticket.company} · ${ticket.id}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
              ),
              IconButton(
                tooltip: ticket.assignee == 'Sarah Chen'
                    ? 'Unassign conversation'
                    : 'Assign conversation to Sarah Chen',
                onPressed: widget.onToggleAssignment,
                icon: Icon(
                  ticket.assignee == 'Sarah Chen'
                      ? Icons.person_remove_alt_1_outlined
                      : Icons.person_add_alt_1_outlined,
                ),
              ),
              IconButton(
                tooltip: conversation.resolved
                    ? 'Reopen conversation'
                    : 'Resolve conversation',
                onPressed: widget.onToggleResolved,
                icon: Icon(
                  conversation.resolved
                      ? Icons.check_circle_outline
                      : Icons.task_alt_outlined,
                ),
              ),
            ],
          ),
        ),
        const Divider(height: 1),
        Container(
          width: double.infinity,
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
          color: Theme.of(context).colorScheme.surfaceContainerHighest,
          child: Wrap(
            spacing: 8,
            runSpacing: 4,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Icon(
                conversation.resolved ? Icons.check_circle : Icons.circle,
                size: 9,
                color: conversation.resolved
                    ? const Color(0xFF26714A)
                    : Theme.of(context).colorScheme.primary,
              ),
              Text(
                conversation.resolved ? 'Resolved' : ticket.status.name,
                style: Theme.of(context).textTheme.bodySmall,
              ),
              Text(
                ticket.assignee == null
                    ? 'Unassigned'
                    : 'Assigned to ${ticket.assignee}',
                style: Theme.of(context).textTheme.bodySmall,
              ),
              Text(
                '${ticket.priority.name} priority',
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ],
          ),
        ),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(14, 18, 14, 18),
            children: [
              Center(
                child: Chip(
                  visualDensity: VisualDensity.compact,
                  label: Text(ticket.time),
                ),
              ),
              const SizedBox(height: 10),
              ...conversation.messages.map(
                (message) => _MessageBubble(message: message),
              ),
            ],
          ),
        ),
        const Divider(height: 1),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (conversation.resolved)
                Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Text(
                    'This conversation is resolved. Reopen it to continue replying.',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                          color: const Color(0xFF93630D),
                        ),
                  ),
                ),
              Row(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Expanded(
                    child: TextField(
                      key: const ValueKey('inbox-reply-field'),
                      controller: _replyController,
                      enabled: !conversation.resolved,
                      minLines: 1,
                      maxLines: 4,
                      textInputAction: TextInputAction.newline,
                      decoration: const InputDecoration(
                        hintText: 'Write a reply...',
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  IconButton.filled(
                    tooltip: 'Send reply',
                    onPressed: conversation.resolved ? null : _sendReply,
                    icon: const Icon(Icons.send_outlined),
                  ),
                ],
              ),
              const SizedBox(height: 4),
              Text(
                'Replying as Sarah Chen',
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _MessageBubble extends StatelessWidget {
  const _MessageBubble({required this.message});

  final InboxMessage message;

  @override
  Widget build(BuildContext context) {
    final alignment =
        message.fromAgent ? CrossAxisAlignment.end : CrossAxisAlignment.start;
    final background = message.fromAgent
        ? Theme.of(context).colorScheme.primary
        : Theme.of(context).colorScheme.surface;
    final foreground = message.fromAgent
        ? Theme.of(context).colorScheme.onPrimary
        : Theme.of(context).colorScheme.onSurface;

    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: Column(
        crossAxisAlignment: alignment,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 4),
            child: Text(
              '${message.author} · ${message.time}',
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ),
          const SizedBox(height: 4),
          ConstrainedBox(
            constraints: BoxConstraints(
              maxWidth: MediaQuery.sizeOf(context).width * 0.78,
            ),
            child: DecoratedBox(
              decoration: BoxDecoration(
                color: background,
                borderRadius: BorderRadius.circular(16),
                border: message.fromAgent
                    ? null
                    : Border.all(color: Theme.of(context).dividerColor),
              ),
              child: Padding(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 10,
                ),
                child: Text(
                  message.content,
                  style: TextStyle(color: foreground),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
