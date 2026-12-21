import '../entities/dashboard_snapshot.dart';
import '../entities/dashboard_ticket.dart';

abstract interface class DashboardRepository {
  Future<DashboardSnapshot> loadDashboard();

  Future<DashboardTicket> createTicket({
    required String requester,
    required String subject,
  });

  Future<DashboardTicket> toggleAssignment(DashboardTicket ticket);
}
