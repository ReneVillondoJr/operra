import 'package:material_ui/material_ui.dart';

import '../../../../core/theme/app_theme.dart';
import '../../domain/entities/dashboard_ticket.dart';
import '../../domain/repositories/dashboard_repository.dart';
import '../controllers/dashboard_controller.dart';
import '../widgets/conversation_list.dart';
import '../widgets/create_ticket_sheet.dart';
import '../widgets/dashboard_metric_cards.dart';
import '../widgets/team_overview.dart';
import '../widgets/weekly_insight_card.dart';

class DashboardPage extends StatefulWidget {
  const DashboardPage({
    required this.repository,
    this.onOpenInbox,
    this.onOpenAiAssistant,
    this.onOpenClients,
    this.onOpenCustomerPortal,
    this.onOpenFiles,
    this.onOpenKnowledgeBase,
    super.key,
  });

  final DashboardRepository repository;
  final VoidCallback? onOpenInbox;
  final VoidCallback? onOpenAiAssistant;
  final VoidCallback? onOpenClients;
  final VoidCallback? onOpenCustomerPortal;
  final VoidCallback? onOpenFiles;
  final VoidCallback? onOpenKnowledgeBase;

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  late final DashboardController _controller;

  @override
  void initState() {
    super.initState();
    _controller = DashboardController(repository: widget.repository)..load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _createConversation() async {
    final details =
        await showModalBottomSheet<({String requester, String subject})>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (_) => const CreateTicketSheet(),
    );
    if (details == null || !mounted) return;

    try {
      await _controller.createTicket(
        requester: details.requester,
        subject: details.subject,
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not create conversation: $error')),
      );
    }
  }

  Future<void> _toggleAssignment(DashboardTicket ticket) async {
    try {
      await _controller.toggleAssignment(ticket);
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not update assignment: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        return Scaffold(
          appBar: AppBar(
            title: const Text(
              'Operra',
              style: TextStyle(fontWeight: FontWeight.w700),
            ),
            actions: [
              IconButton(
                tooltip: 'Inbox',
                onPressed: widget.onOpenInbox,
                icon: const Icon(Icons.inbox_outlined),
              ),
              IconButton(
                tooltip: 'Customers',
                onPressed: widget.onOpenClients,
                icon: const Icon(Icons.people_outline),
              ),
              IconButton(
                tooltip: 'AI assistant',
                onPressed: widget.onOpenAiAssistant,
                icon: const Icon(Icons.smart_toy_outlined),
              ),
              IconButton(
                tooltip: 'Customer portal',
                onPressed: widget.onOpenCustomerPortal,
                icon: const Icon(Icons.support_agent_outlined),
              ),
              IconButton(
                tooltip: 'Files',
                onPressed: widget.onOpenFiles,
                icon: const Icon(Icons.folder_outlined),
              ),
              IconButton(
                tooltip: 'Knowledge base',
                onPressed: widget.onOpenKnowledgeBase,
                icon: const Icon(Icons.menu_book_outlined),
              ),
            ],
          ),
          floatingActionButton: FloatingActionButton.extended(
            onPressed: _createConversation,
            icon: const Icon(Icons.add),
            label: const Text('Create new'),
          ),
          body: _buildBody(),
        );
      },
    );
  }

  Widget _buildBody() {
    if (_controller.isLoading && _controller.tickets.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_controller.errorMessage != null && _controller.tickets.isEmpty) {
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

    return RefreshIndicator(
      onRefresh: _controller.load,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 100),
        children: [
          const _WelcomeHeader(),
          const SizedBox(height: 16),
          TextField(
            onChanged: _controller.setSearch,
            decoration: const InputDecoration(
              hintText: 'Search conversations',
              prefixIcon: Icon(Icons.search),
            ),
          ),
          const SizedBox(height: 16),
          const DashboardMetricCards(),
          const SizedBox(height: 16),
          ConversationList(
            tickets: _controller.visibleTickets,
            filter: _controller.filter,
            onFilterChanged: _controller.setFilter,
            onToggleAssignment: _toggleAssignment,
          ),
          const SizedBox(height: 16),
          TeamOverview(activity: _controller.activity),
          const SizedBox(height: 16),
          const WeeklyInsightCard(),
          const SizedBox(height: 16),
          Center(
            child: Text(
              'Made for better conversations  ♥',
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ),
        ],
      ),
    );
  }
}

class _WelcomeHeader extends StatelessWidget {
  const _WelcomeHeader();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            const Icon(Icons.circle, size: 8, color: Color(0xFF2EAA6B)),
            const SizedBox(width: 7),
            Text(
              'MONDAY, OCTOBER 21, 2024',
              style: Theme.of(context).textTheme.labelSmall?.copyWith(
                    color: AppTheme.muted,
                    letterSpacing: 1,
                  ),
            ),
          ],
        ),
        const SizedBox(height: 7),
        Text(
          'Good morning, Sarah ✳',
          style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                color: AppTheme.ink,
                fontWeight: FontWeight.w700,
              ),
        ),
        const SizedBox(height: 3),
        Text(
          'Here’s what’s happening with your team today.',
          style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: AppTheme.muted,
              ),
        ),
      ],
    );
  }
}
