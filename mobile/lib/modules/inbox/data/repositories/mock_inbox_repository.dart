import '../../../dashboard/domain/entities/dashboard_ticket.dart';
import '../../domain/entities/inbox_conversation.dart';
import '../../domain/repositories/inbox_repository.dart';

class MockInboxRepository implements InboxRepository {
  static const _conversations = <InboxConversation>[
    InboxConversation(
      ticket: DashboardTicket(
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
      preview:
          'No error message. I’ve tried twice in Chrome and once on my phone.',
      channel: InboxChannel.email,
      unread: true,
      resolved: false,
      messages: [
        InboxMessage(
          id: '#TK-2849-0',
          author: 'Jamie Lee',
          initials: 'JL',
          content:
              'Hi, I’m trying to update the billing card on our account, but the save button keeps spinning and nothing changes.',
          time: '10:18 AM',
          fromAgent: false,
        ),
        InboxMessage(
          id: '#TK-2849-1',
          author: 'Sarah Chen',
          initials: 'SC',
          content:
              'Sorry about that, Jamie. I can help. Are you seeing any message after the spinner stops?',
          time: '10:21 AM',
          fromAgent: true,
        ),
        InboxMessage(
          id: '#TK-2849-2',
          author: 'Jamie Lee',
          initials: 'JL',
          content:
              'No error message. I’ve tried twice in Chrome and once on my phone.',
          time: '10:24 AM',
          fromAgent: false,
        ),
      ],
    ),
    InboxConversation(
      ticket: DashboardTicket(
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
      preview:
          'The team plan includes 10 seats, and you can add more at any time.',
      channel: InboxChannel.chat,
      unread: false,
      resolved: false,
      messages: [
        InboxMessage(
          id: '#TK-2848-0',
          author: 'Alex Morgan',
          initials: 'AM',
          content:
              'We’re looking at the team plan for our growing clinic. Can you clarify how many seats are included?',
          time: '9:56 AM',
          fromAgent: false,
        ),
        InboxMessage(
          id: '#TK-2848-1',
          author: 'Avery Mitchell',
          initials: 'AM',
          content:
              'The team plan includes 10 seats, and you can add more at any time. I can also walk you through the options.',
          time: '10:02 AM',
          fromAgent: true,
        ),
      ],
    ),
    InboxConversation(
      ticket: DashboardTicket(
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
      preview: 'Is there a way to export our monthly report as a spreadsheet?',
      channel: InboxChannel.email,
      unread: false,
      resolved: false,
      messages: [
        InboxMessage(
          id: '#TK-2847-0',
          author: 'Sam Kim',
          initials: 'SK',
          content:
              'Is there a way to export our monthly report as a spreadsheet?',
          time: '9:42 AM',
          fromAgent: false,
        ),
        InboxMessage(
          id: '#TK-2847-1',
          author: 'Sarah Chen',
          initials: 'SC',
          content:
              'Absolutely. Open Reports, choose the month, then select Export CSV in the top-right menu.',
          time: '9:48 AM',
          fromAgent: true,
        ),
      ],
    ),
    InboxConversation(
      ticket: DashboardTicket(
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
      preview:
          'I’ve reconnected it, but the sync status is still showing an error.',
      channel: InboxChannel.email,
      unread: true,
      resolved: false,
      messages: [
        InboxMessage(
          id: '#TK-2846-0',
          author: 'Drew Parker',
          initials: 'DP',
          content:
              'Our integration stopped syncing about an hour ago. The dashboard still shows yesterday’s data.',
          time: '9:11 AM',
          fromAgent: false,
        ),
        InboxMessage(
          id: '#TK-2846-1',
          author: 'Drew Parker',
          initials: 'DP',
          content:
              'I’ve reconnected it, but the sync status is still showing an error.',
          time: '9:15 AM',
          fromAgent: false,
        ),
      ],
    ),
  ];

  @override
  Future<List<InboxConversation>> loadConversations() async {
    return List.unmodifiable(_conversations);
  }
}
