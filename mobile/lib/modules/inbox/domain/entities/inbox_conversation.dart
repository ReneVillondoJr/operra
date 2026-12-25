import '../../../dashboard/domain/entities/dashboard_ticket.dart';

enum InboxFilter { all, unread, mine, unassigned, urgent }

enum InboxChannel { email, chat }

class InboxMessage {
  const InboxMessage({
    required this.id,
    required this.author,
    required this.initials,
    required this.content,
    required this.time,
    required this.fromAgent,
  });

  final String id;
  final String author;
  final String initials;
  final String content;
  final String time;
  final bool fromAgent;
}

class InboxConversation {
  const InboxConversation({
    required this.ticket,
    required this.preview,
    required this.channel,
    required this.unread,
    required this.resolved,
    required this.messages,
  });

  final DashboardTicket ticket;
  final String preview;
  final InboxChannel channel;
  final bool unread;
  final bool resolved;
  final List<InboxMessage> messages;

  InboxConversation copyWith({
    DashboardTicket? ticket,
    String? preview,
    InboxChannel? channel,
    bool? unread,
    bool? resolved,
    List<InboxMessage>? messages,
  }) {
    return InboxConversation(
      ticket: ticket ?? this.ticket,
      preview: preview ?? this.preview,
      channel: channel ?? this.channel,
      unread: unread ?? this.unread,
      resolved: resolved ?? this.resolved,
      messages: messages ?? this.messages,
    );
  }
}
