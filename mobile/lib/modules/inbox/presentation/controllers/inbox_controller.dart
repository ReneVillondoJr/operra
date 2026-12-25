import 'package:flutter/foundation.dart';

import '../../../dashboard/domain/entities/dashboard_ticket.dart';
import '../../domain/entities/inbox_conversation.dart';
import '../../domain/repositories/inbox_repository.dart';

class InboxController extends ChangeNotifier {
  InboxController({required InboxRepository repository})
      : _repository = repository;

  static const currentAgent = 'Sarah Chen';

  final InboxRepository _repository;
  List<InboxConversation> conversations = const [];
  InboxFilter filter = InboxFilter.all;
  String search = '';
  bool isLoading = true;
  String? errorMessage;

  int get openCount =>
      conversations.where((conversation) => !conversation.resolved).length;

  List<InboxConversation> get visibleConversations {
    final query = search.trim().toLowerCase();
    return conversations.where((conversation) {
      final ticket = conversation.ticket;
      final matchesFilter = switch (filter) {
        InboxFilter.all => true,
        InboxFilter.unread => conversation.unread,
        InboxFilter.mine => ticket.assignee == currentAgent,
        InboxFilter.unassigned => ticket.assignee == null,
        InboxFilter.urgent => ticket.priority == TicketPriority.urgent,
      };
      final matchesSearch = query.isEmpty ||
          [
            ticket.name,
            ticket.company,
            ticket.subject,
            conversation.preview,
            ticket.id,
          ].any((value) => value.toLowerCase().contains(query));
      return matchesFilter && matchesSearch;
    }).toList();
  }

  int countFor(InboxFilter value) {
    return conversations.where((conversation) {
      return switch (value) {
        InboxFilter.all => true,
        InboxFilter.unread => conversation.unread,
        InboxFilter.mine => conversation.ticket.assignee == currentAgent,
        InboxFilter.unassigned => conversation.ticket.assignee == null,
        InboxFilter.urgent =>
          conversation.ticket.priority == TicketPriority.urgent,
      };
    }).length;
  }

  Future<void> load() async {
    isLoading = true;
    errorMessage = null;
    notifyListeners();
    try {
      conversations = await _repository.loadConversations();
    } catch (error) {
      errorMessage = 'Could not load inbox: $error';
    } finally {
      isLoading = false;
      notifyListeners();
    }
  }

  void setFilter(InboxFilter value) {
    filter = value;
    notifyListeners();
  }

  void setSearch(String value) {
    search = value;
    notifyListeners();
  }

  void markRead(String id) {
    _updateConversation(id, (conversation) {
      return conversation.copyWith(unread: false);
    });
  }

  void toggleAssignment(String id) {
    _updateConversation(id, (conversation) {
      final ticket = conversation.ticket;
      return conversation.copyWith(
        ticket: ticket.copyWith(
          assignee: ticket.assignee == currentAgent ? null : currentAgent,
        ),
      );
    });
  }

  void toggleResolved(String id) {
    _updateConversation(id, (conversation) {
      return conversation.copyWith(resolved: !conversation.resolved);
    });
  }

  void sendReply(String id, String content) {
    final trimmedContent = content.trim();
    if (trimmedContent.isEmpty) return;

    _updateConversation(id, (conversation) {
      final message = InboxMessage(
        id: '$id-${DateTime.now().microsecondsSinceEpoch}',
        author: currentAgent,
        initials: 'SC',
        content: trimmedContent,
        time: 'Just now',
        fromAgent: true,
      );
      final ticket = conversation.ticket;
      return conversation.copyWith(
        ticket: DashboardTicket(
          initials: ticket.initials,
          tone: ticket.tone,
          name: ticket.name,
          company: ticket.company,
          subject: ticket.subject,
          id: ticket.id,
          time: 'Just now',
          priority: ticket.priority,
          status: ticket.status,
          assignee: ticket.assignee,
        ),
        preview: trimmedContent,
        unread: false,
        messages: [...conversation.messages, message],
      );
    });
  }

  void _updateConversation(
    String id,
    InboxConversation Function(InboxConversation) update,
  ) {
    conversations = conversations
        .map((conversation) =>
            conversation.ticket.id == id ? update(conversation) : conversation)
        .toList();
    notifyListeners();
  }
}
