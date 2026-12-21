import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:operra_mobile/app/app.dart';

void useMobileViewport(WidgetTester tester) {
  tester.view.physicalSize = const Size(390, 1000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
}

void main() {
  testWidgets('dashboard displays metrics and filters urgent conversations', (
    tester,
  ) async {
    useMobileViewport(tester);
    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();

    expect(find.text('Good morning, Sarah ✳'), findsOneWidget);
    expect(find.text('Open conversations'), findsOneWidget);
    expect(find.text('Unable to update my billing details'), findsOneWidget);

    final urgentFilter = find.widgetWithText(FilterChip, 'Urgent');
    await tester.scrollUntilVisible(
      urgentFilter,
      100,
      scrollable: find
          .byWidgetPredicate(
            (widget) =>
                widget is Scrollable &&
                widget.axisDirection == AxisDirection.right,
          )
          .first,
    );
    await tester.tap(urgentFilter);
    await tester.pumpAndSettle();

    expect(find.text('Integration stopped syncing'), findsOneWidget);
    expect(find.text('Unable to update my billing details'), findsNothing);
  });

  testWidgets('dashboard creates and displays a conversation', (tester) async {
    useMobileViewport(tester);
    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();

    await tester.tap(find.text('Create new'));
    await tester.pumpAndSettle();
    await tester.enterText(
      find.byType(TextFormField).at(0),
      'Taylor Smith',
    );
    await tester.enterText(
      find.byType(TextFormField).at(1),
      'Need help signing in',
    );
    await tester.tap(find.text('Create conversation'));
    await tester.pumpAndSettle();

    expect(find.text('Taylor Smith'), findsOneWidget);
    expect(find.text('Need help signing in'), findsOneWidget);
  });
}
