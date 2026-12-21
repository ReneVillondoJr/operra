import 'package:flutter/foundation.dart';

import '../../domain/entities/dashboard_activity.dart';
import '../../domain/entities/dashboard_ticket.dart';
import '../../domain/repositories/dashboard_repository.dart';

class DashboardController extends ChangeNotifier {
  DashboardController({required DashboardRepository repository})
      : _repository = repository;

  static const currentAgent = 'Sarah Chen';

  final DashboardRepository _repository;
  List<DashboardTicket> tickets = const [];
  List<DashboardActivity> activity = const [];
  TicketFilter filter = TicketFilter.all;
  String search = '';
  bool isLoading = false;
  String? errorMessage;

  List<DashboardTicket> get visibleTickets {
    final query = search.trim().toLowerCase();
    return tickets.where((ticket) {
      final matchesFilter = switch (filter) {
        TicketFilter.all => true,
        TicketFilter.mine => ticket.assignee == currentAgent,
        TicketFilter.unassigned => ticket.assignee == null,
        TicketFilter.urgent => ticket.priority == TicketPriority.urgent,
      };
      final matchesSearch = query.isEmpty ||
          [
            ticket.name,
            ticket.company,
            ticket.subject,
            ticket.id,
          ].any((value) => value.toLowerCase().contains(query));
      return matchesFilter && matchesSearch;
    }).toList();
  }

  Future<void> load() async {
    isLoading = true;
    errorMessage = null;
    notifyListeners();
    try {
      final snapshot = await _repository.loadDashboard();
      tickets = snapshot.tickets;
      activity = snapshot.activity;
    } catch (error) {
      errorMessage = 'Could not load the dashboard: $error';
    } finally {
      isLoading = false;
      notifyListeners();
    }
  }

  void setFilter(TicketFilter value) {
    filter = value;
    notifyListeners();
  }

  void setSearch(String value) {
    search = value;
    notifyListeners();
  }

  Future<void> createTicket({
    required String requester,
    required String subject,
  }) async {
    final ticket = await _repository.createTicket(
      requester: requester,
      subject: subject,
    );
    tickets = [ticket, ...tickets];
    filter = TicketFilter.all;
    search = '';
    notifyListeners();
  }

  Future<void> toggleAssignment(DashboardTicket ticket) async {
    final updated = await _repository.toggleAssignment(ticket);
    tickets = tickets
        .map((current) => current.id == ticket.id ? updated : current)
        .toList();
    notifyListeners();
  }
}
