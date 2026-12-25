import 'package:material_ui/material_ui.dart';

import '../../domain/entities/inbox_conversation.dart';
import '../../domain/repositories/inbox_repository.dart';
import '../controllers/inbox_controller.dart';
import '../widgets/inbox_conversation_detail.dart';
import '../widgets/inbox_conversation_list.dart';

class InboxPage extends StatefulWidget {
  const InboxPage({required this.repository, super.key});

  final InboxRepository repository;

  @override
  State<InboxPage> createState() => _InboxPageState();
}

class _InboxPageState extends State<InboxPage> {
  late final InboxController _controller;
  String? _selectedId;

  @override
  void initState() {
    super.initState();
    _controller = InboxController(repository: widget.repository)..load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _selectConversation(InboxConversation conversation) {
    setState(() => _selectedId = conversation.ticket.id);
    _controller.markRead(conversation.ticket.id);
  }

  void _showList() {
    setState(() => _selectedId = null);
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final selectedConversation = _selectedId == null
            ? null
            : _controller.conversations.firstWhere(
                (conversation) => conversation.ticket.id == _selectedId,
              );
        return Scaffold(
          appBar: AppBar(
            leading: selectedConversation == null
                ? null
                : IconButton(
                    tooltip: 'Back to inbox',
                    onPressed: _showList,
                    icon: const Icon(Icons.arrow_back),
                  ),
            title: Text(selectedConversation?.ticket.name ?? 'Inbox'),
            actions: [
              if (selectedConversation == null)
                Padding(
                  padding: const EdgeInsets.only(right: 16),
                  child: Center(
                    child: Chip(
                      avatar: const Icon(
                        Icons.circle,
                        size: 8,
                        color: Color(0xFF7657D5),
                      ),
                      label: Text('${_controller.openCount} open'),
                      visualDensity: VisualDensity.compact,
                    ),
                  ),
                ),
            ],
          ),
          body: _buildBody(selectedConversation),
        );
      },
    );
  }

  Widget _buildBody(InboxConversation? selectedConversation) {
    if (_controller.isLoading && _controller.conversations.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_controller.errorMessage != null && _controller.conversations.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                _controller.errorMessage!,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: _controller.load,
                child: const Text('Try again'),
              ),
            ],
          ),
        ),
      );
    }

    if (selectedConversation != null) {
      return InboxConversationDetail(
        key: ValueKey(selectedConversation.ticket.id),
        conversation: selectedConversation,
        onToggleAssignment: () =>
            _controller.toggleAssignment(selectedConversation.ticket.id),
        onToggleResolved: () =>
            _controller.toggleResolved(selectedConversation.ticket.id),
        onSendReply: (content) {
          _controller.sendReply(selectedConversation.ticket.id, content);
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Reply sent')),
          );
        },
      );
    }

    return RefreshIndicator(
      onRefresh: _controller.load,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
        children: [
          InboxConversationList(
            conversations: _controller.visibleConversations,
            filter: _controller.filter,
            countFor: _controller.countFor,
            onSearchChanged: _controller.setSearch,
            onFilterChanged: (filter) {
              if (filter != _controller.filter) _controller.setFilter(filter);
            },
            onSelect: _selectConversation,
          ),
        ],
      ),
    );
  }
}
