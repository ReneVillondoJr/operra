import 'package:material_ui/material_ui.dart';

import '../../../dashboard/domain/entities/dashboard_ticket.dart';
import '../../../dashboard/presentation/widgets/dashboard_avatar.dart';
import '../../domain/entities/inbox_conversation.dart';

class InboxConversationList extends StatelessWidget {
  const InboxConversationList({
    required this.conversations,
    required this.filter,
    required this.countFor,
    required this.onFilterChanged,
    required this.onSearchChanged,
    required this.onSelect,
    super.key,
  });

  final List<InboxConversation> conversations;
  final InboxFilter filter;
  final int Function(InboxFilter) countFor;
  final ValueChanged<InboxFilter> onFilterChanged;
  final ValueChanged<String> onSearchChanged;
  final ValueChanged<InboxConversation> onSelect;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'CUSTOMER SUPPORT',
          style: Theme.of(context).textTheme.labelSmall?.copyWith(
                color: Theme.of(context).colorScheme.primary,
                fontWeight: FontWeight.w700,
                letterSpacing: 1,
              ),
        ),
        const SizedBox(height: 6),
        Text('Inbox', style: Theme.of(context).textTheme.headlineSmall),
        const SizedBox(height: 4),
        Text(
          'Manage customer conversations and keep every request moving.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 16),
        TextField(
          decoration: const InputDecoration(
            hintText: 'Search conversations...',
            prefixIcon: Icon(Icons.search),
          ),
          onChanged: onSearchChanged,
        ),
        const SizedBox(height: 12),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: InboxFilter.values.map((value) {
              final label = switch (value) {
                InboxFilter.all => 'All',
                InboxFilter.unread => 'Unread',
                InboxFilter.mine => 'Mine',
                InboxFilter.unassigned => 'Unassigned',
                InboxFilter.urgent => 'Urgent',
              };
              return Padding(
                padding: const EdgeInsets.only(right: 6),
                child: FilterChip(
                  label: Text('$label ${countFor(value)}'),
                  selected: filter == value,
                  onSelected: (_) => onFilterChanged(value),
                  visualDensity: VisualDensity.compact,
                ),
              );
            }).toList(),
          ),
        ),
        const SizedBox(height: 8),
        if (conversations.isEmpty)
          const Card(
            child: Padding(
              padding: EdgeInsets.all(18),
              child: Center(
                child: Text(
                  'No conversations match. Try another filter or search.',
                  textAlign: TextAlign.center,
                ),
              ),
            ),
          )
        else
          ...conversations.map(
            (conversation) => _ConversationTile(
              conversation: conversation,
              onTap: () => onSelect(conversation),
            ),
          ),
      ],
    );
  }
}

class _ConversationTile extends StatelessWidget {
  const _ConversationTile({
    required this.conversation,
    required this.onTap,
  });

  final InboxConversation conversation;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final ticket = conversation.ticket;
    final priorityColor = switch (ticket.priority) {
      TicketPriority.urgent => const Color(0xFFCC3D55),
      TicketPriority.high => const Color(0xFFBD6A26),
      TicketPriority.normal => Colors.blueGrey,
    };

    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Stack(
                children: [
                  DashboardAvatar(
                    initials: ticket.initials,
                    tone: ticket.tone,
                    size: 36,
                  ),
                  if (conversation.unread)
                    Positioned(
                      right: 0,
                      top: 0,
                      child: Container(
                        width: 9,
                        height: 9,
                        decoration: BoxDecoration(
                          color: Theme.of(context).colorScheme.primary,
                          shape: BoxShape.circle,
                          border: Border.all(
                            color: Theme.of(context).colorScheme.surface,
                          ),
                        ),
                      ),
                    ),
                ],
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            ticket.name,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontWeight: FontWeight.w600),
                          ),
                        ),
                        Text(
                          ticket.time,
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                    Text(
                      ticket.subject,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: Theme.of(context).textTheme.bodyMedium,
                    ),
                    const SizedBox(height: 3),
                    Text(
                      conversation.preview,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                    const SizedBox(height: 6),
                    Wrap(
                      spacing: 8,
                      runSpacing: 4,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        Text(
                          ticket.priority.name,
                          style: TextStyle(
                            color: priorityColor,
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          conversation.channel == InboxChannel.email
                              ? 'Email'
                              : 'Chat',
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                        if (ticket.assignee == null)
                          Text(
                            'Unassigned',
                            style: Theme.of(context)
                                .textTheme
                                .bodySmall
                                ?.copyWith(color: const Color(0xFF93630D)),
                          ),
                        if (conversation.resolved)
                          const Text(
                            'Resolved',
                            style: TextStyle(
                              color: Color(0xFF26714A),
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
