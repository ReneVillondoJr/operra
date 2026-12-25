import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/app/app.dart';

void main() {
  testWidgets('inbox filters conversations and supports a reply workflow', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(390, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Inbox'));
    await tester.pumpAndSettle();

    expect(
        find.text(
            'Manage customer conversations and keep every request moving.'),
        findsOneWidget);
    expect(find.text('4 open'), findsOneWidget);

    final urgentFilter = find.widgetWithText(FilterChip, 'Urgent 1');
    await tester.ensureVisible(urgentFilter);
    await tester.tap(urgentFilter);
    await tester.pumpAndSettle();

    expect(find.text('Drew Parker'), findsOneWidget);
    expect(find.text('Jamie Lee'), findsNothing);

    await tester.tap(find.text('Drew Parker'));
    await tester.pumpAndSettle();
    expect(
        find.text(
            'Our integration stopped syncing about an hour ago. The dashboard still shows yesterday’s data.'),
        findsOneWidget);

    await tester.enterText(
      find.byKey(const ValueKey('inbox-reply-field')),
      'I will investigate the sync logs.',
    );
    await tester.tap(find.byTooltip('Send reply'));
    await tester.pumpAndSettle();

    expect(find.text('I will investigate the sync logs.'), findsOneWidget);
    expect(find.text('Reply sent'), findsOneWidget);

    await tester.tap(find.byTooltip('Resolve conversation'));
    await tester.pumpAndSettle();
    expect(
        find.text(
            'This conversation is resolved. Reopen it to continue replying.'),
        findsOneWidget);
    expect(find.byTooltip('Reopen conversation'), findsOneWidget);
  });
}
