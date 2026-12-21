import 'package:flutter_test/flutter_test.dart';
import 'package:operra_mobile/modules/dashboard/data/repositories/mock_dashboard_repository.dart';
import 'package:operra_mobile/modules/dashboard/domain/entities/dashboard_ticket.dart';
import 'package:operra_mobile/modules/dashboard/presentation/controllers/dashboard_controller.dart';

void main() {
  late DashboardController controller;

  setUp(() {
    controller = DashboardController(
      repository: MockDashboardRepository(),
    );
  });

  tearDown(() {
    controller.dispose();
  });

  test('filters conversations by urgent priority and search text', () async {
    await controller.load();
    controller.setFilter(TicketFilter.urgent);
    controller.setSearch('integration');

    expect(controller.visibleTickets, hasLength(1));
    expect(controller.visibleTickets.single.id, '#TK-2846');

    controller.setSearch('billing');
    expect(controller.visibleTickets, isEmpty);
  });

  test('creating a conversation adds it and resets search and filter',
      () async {
    await controller.load();
    controller.setFilter(TicketFilter.urgent);
    controller.setSearch('integration');

    await controller.createTicket(
      requester: 'Taylor Smith',
      subject: 'Need help signing in',
    );

    expect(controller.filter, TicketFilter.all);
    expect(controller.search, isEmpty);
    expect(controller.tickets.first.name, 'Taylor Smith');
    expect(controller.tickets.first.initials, 'TS');
  });
}
