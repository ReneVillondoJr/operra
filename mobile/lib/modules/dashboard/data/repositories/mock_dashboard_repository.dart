import '../../domain/entities/dashboard_activity.dart';
import '../../domain/entities/dashboard_snapshot.dart';
import '../../domain/entities/dashboard_ticket.dart';
import '../../domain/repositories/dashboard_repository.dart';

class MockDashboardRepository implements DashboardRepository {
  var _tickets = <DashboardTicket>[
    const DashboardTicket(
      initials: 'JL',
      tone: AvatarTone.peach,
      name: 'Jamie Lee',
      company: 'Northstar Studio',
      subject: 'Unable to update my billing details',
      id: '#TK-2849',
      time: '4 min ago',
      priority: TicketPriority.high,
      status: TicketStatus.open,
      assignee: 'Sarah Chen',
    ),
    const DashboardTicket(
      initials: 'AM',
      tone: AvatarTone.lavender,
      name: 'Alex Morgan',
      company: 'Forma Health',
      subject: 'Question about the team plan',
      id: '#TK-2848',
      time: '18 min ago',
      priority: TicketPriority.normal,
      status: TicketStatus.inProgress,
      assignee: 'Avery Mitchell',
    ),
    const DashboardTicket(
      initials: 'SK',
      tone: AvatarTone.mint,
      name: 'Sam Kim',
      company: 'Meridian Labs',
      subject: 'Exporting our monthly report',
      id: '#TK-2847',
      time: '32 min ago',
      priority: TicketPriority.normal,
      status: TicketStatus.open,
      assignee: null,
    ),
    const DashboardTicket(
      initials: 'DP',
      tone: AvatarTone.blue,
      name: 'Drew Parker',
      company: 'Atlas & Co.',
      subject: 'Integration stopped syncing',
      id: '#TK-2846',
      time: '1 hr ago',
      priority: TicketPriority.urgent,
      status: TicketStatus.inProgress,
      assignee: null,
    ),
  ];

  static const _activity = <DashboardActivity>[
    DashboardActivity(
      initials: 'AM',
      tone: AvatarTone.lavender,
      name: 'Avery Mitchell',
      action: 'resolved a ticket',
      detail: 'Login loop on Safari',
      time: '8m',
    ),
    DashboardActivity(
      initials: 'JL',
      tone: AvatarTone.peach,
      name: 'Jordan Lee',
      action: 'replied to',
      detail: 'Refund request · Northstar',
      time: '24m',
    ),
    DashboardActivity(
      initials: 'SK',
      tone: AvatarTone.mint,
      name: 'Sofia Kim',
      action: 'joined the team',
      detail: 'Customer success',
      time: '1h',
    ),
  ];

  @override
  Future<DashboardSnapshot> loadDashboard() async {
    return DashboardSnapshot(
      tickets: List.unmodifiable(_tickets),
      activity: _activity,
    );
  }

  @override
  Future<DashboardTicket> createTicket({
    required String requester,
    required String subject,
  }) async {
    final initials = requester
        .trim()
        .split(RegExp(r'\s+'))
        .where((part) => part.isNotEmpty)
        .take(2)
        .map((part) => part[0].toUpperCase())
        .join();
    final ticket = DashboardTicket(
      initials: initials,
      tone: AvatarTone.blue,
      name: requester.trim(),
      company: 'New customer',
      subject: subject.trim(),
      id: '#TK-${2850 + _tickets.length - 4}',
      time: 'Just now',
      priority: TicketPriority.normal,
      status: TicketStatus.open,
      assignee: null,
    );
    _tickets = [ticket, ..._tickets];
    return ticket;
  }

  @override
  Future<DashboardTicket> toggleAssignment(DashboardTicket ticket) async {
    final updated = ticket.copyWith(
      assignee: ticket.assignee == 'Sarah Chen' ? null : 'Sarah Chen',
    );
    _tickets = _tickets
        .map((current) => current.id == ticket.id ? updated : current)
        .toList();
    return updated;
  }
}
