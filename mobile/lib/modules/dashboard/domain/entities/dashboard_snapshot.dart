import 'dashboard_activity.dart';
import 'dashboard_ticket.dart';

class DashboardSnapshot {
  const DashboardSnapshot({
    required this.tickets,
    required this.activity,
  });

  final List<DashboardTicket> tickets;
  final List<DashboardActivity> activity;
}
