import 'package:material_ui/material_ui.dart';

import '../../domain/entities/dashboard_ticket.dart';
import 'dashboard_avatar.dart';

class ConversationList extends StatelessWidget {
  const ConversationList({
    required this.tickets,
    required this.filter,
    required this.onFilterChanged,
    required this.onToggleAssignment,
    super.key,
  });

  final List<DashboardTicket> tickets;
  final TicketFilter filter;
  final ValueChanged<TicketFilter> onFilterChanged;
  final ValueChanged<DashboardTicket> onToggleAssignment;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(14, 14, 14, 4),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    'Recent conversations',
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                ),
                Text(
                  '${tickets.length} shown',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              'Stay on top of what your customers need.',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 8),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  _FilterChip(
                    label: 'All',
                    selected: filter == TicketFilter.all,
                    onTap: () => onFilterChanged(TicketFilter.all),
                  ),
                  _FilterChip(
                    label: 'Mine',
                    selected: filter == TicketFilter.mine,
                    onTap: () => onFilterChanged(TicketFilter.mine),
                  ),
                  _FilterChip(
                    label: 'Unassigned',
                    selected: filter == TicketFilter.unassigned,
                    onTap: () => onFilterChanged(TicketFilter.unassigned),
                  ),
                  _FilterChip(
                    label: 'Urgent',
                    selected: filter == TicketFilter.urgent,
                    onTap: () => onFilterChanged(TicketFilter.urgent),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 4),
            if (tickets.isEmpty)
              const Padding(
                padding: EdgeInsets.symmetric(vertical: 28),
                child: Center(
                  child: Text('No conversations match. Try another filter.'),
                ),
              )
            else
              ...tickets.map(
                (ticket) => _ConversationTile(
                  ticket: ticket,
                  onToggleAssignment: () => onToggleAssignment(ticket),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _FilterChip extends StatelessWidget {
  const _FilterChip({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: FilterChip(
        label: Text(label),
        selected: selected,
        onSelected: (_) => onTap(),
        showCheckmark: false,
        visualDensity: VisualDensity.compact,
      ),
    );
  }
}

class _ConversationTile extends StatelessWidget {
  const _ConversationTile({
    required this.ticket,
    required this.onToggleAssignment,
  });

  final DashboardTicket ticket;
  final VoidCallback onToggleAssignment;

  @override
  Widget build(BuildContext context) {
    final priorityColor = switch (ticket.priority) {
      TicketPriority.urgent => const Color(0xFFCC3D55),
      TicketPriority.high => const Color(0xFFBD6A26),
      TicketPriority.normal => Colors.blueGrey,
    };
    final statusLabel =
        ticket.status == TicketStatus.open ? 'Open' : 'In progress';

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          DashboardAvatar(
              initials: ticket.initials, tone: ticket.tone, size: 36),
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
                  ticket.company,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 6),
                Text(
                  ticket.subject,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                const SizedBox(height: 5),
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
                    _StatusBadge(label: statusLabel),
                    Text(
                      '${ticket.id} · ${ticket.time}',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
              ],
            ),
          ),
          IconButton(
            tooltip: ticket.assignee == 'Sarah Chen'
                ? 'Unassign from Sarah Chen'
                : 'Assign to Sarah Chen',
            onPressed: onToggleAssignment,
            icon: Icon(
              ticket.assignee == 'Sarah Chen'
                  ? Icons.person_remove_alt_1_outlined
                  : Icons.person_add_alt_1_outlined,
            ),
          ),
        ],
      ),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  const _StatusBadge({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    final open = label == 'Open';
    return DecoratedBox(
      decoration: BoxDecoration(
        color: open ? const Color(0xFFEDEEFF) : const Color(0xFFFFF3DC),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
        child: Text(
          label,
          style: TextStyle(
            color: open ? const Color(0xFF4F50A8) : const Color(0xFF93630D),
            fontSize: 10,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
    );
  }
}
