import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/modules/clients/data/customers.dart';
import 'package:operra_mobile/modules/clients/domain/entities/customer.dart';
import 'package:operra_mobile/modules/clients/domain/repositories/customer_repository.dart';
import 'package:operra_mobile/modules/clients/presentation/pages/clients_page.dart';

class _MemoryCustomerRepository implements CustomerRepository {
  final List<Customer> _customers = [...initialCustomers];

  @override
  Future<List<Customer>> loadCustomers() async => List.unmodifiable(_customers);

  @override
  Future<List<Customer>> createCustomer(Customer customer) async {
    if (_customers.any(
      (item) => item.email.toLowerCase() == customer.email.toLowerCase(),
    )) {
      throw StateError('A customer with this email already exists.');
    }
    _customers.insert(0, customer);
    return List.unmodifiable(_customers);
  }
}

void _useMobileViewport(WidgetTester tester) {
  tester.view.physicalSize = const Size(390, 1000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
}

Future<void> _enterText(
  WidgetTester tester,
  Finder finder,
  String value,
) async {
  await tester.ensureVisible(finder);
  await tester.pumpAndSettle();
  await tester.enterText(finder, value);
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('customer creation adds a searchable directory entry', (
    tester,
  ) async {
    _useMobileViewport(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: ClientsPage(repository: _MemoryCustomerRepository()),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Jamie Lee'), findsOneWidget);
    await tester.tap(find.text('Create customer'));
    await tester.pumpAndSettle();

    await _enterText(tester, find.byType(TextFormField).at(0), 'Taylor Smith');
    await _enterText(
      tester,
      find.byType(TextFormField).at(1),
      'Northstar Studio',
    );
    await _enterText(
      tester,
      find.byType(TextFormField).at(2),
      'taylor@example.com',
    );
    await tester.tap(find.text('Create customer').last);
    await tester.pumpAndSettle();

    expect(find.text('Taylor Smith'), findsOneWidget);
    expect(find.text('TS'), findsOneWidget);
    expect(find.text('taylor@example.com'), findsOneWidget);

    await _enterText(tester, find.byType(TextField), 'northstar');
    expect(find.text('Taylor Smith'), findsOneWidget);
    expect(find.text('Jamie Lee'), findsOneWidget);
    expect(find.text('Alex Morgan'), findsNothing);
  });

  testWidgets('duplicate customer email is rejected case-insensitively', (
    tester,
  ) async {
    _useMobileViewport(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: ClientsPage(repository: _MemoryCustomerRepository()),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Create customer'));
    await tester.pumpAndSettle();
    await _enterText(tester, find.byType(TextFormField).at(0), 'Jamie Again');
    await _enterText(tester, find.byType(TextFormField).at(1), 'Another Co.');
    await _enterText(
      tester,
      find.byType(TextFormField).at(2),
      'JAMIE@NORTHSTAR.STUDIO',
    );
    await tester.tap(find.text('Create customer').last);
    await tester.pumpAndSettle();

    expect(
      find.text(
        'Could not create customer: Bad state: A customer with this email already exists.',
      ),
      findsOneWidget,
    );
    expect(find.text('Jamie Again'), findsNothing);
  });
}
