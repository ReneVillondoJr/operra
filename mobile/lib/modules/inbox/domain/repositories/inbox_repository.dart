import '../entities/inbox_conversation.dart';

abstract interface class InboxRepository {
  Future<List<InboxConversation>> loadConversations();
}
