import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/app/app.dart';

void main() {
  testWidgets('dashboard opens the matching disabled customer portal entry', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(390, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();

    await tester.tap(find.byTooltip('Customer portal'));
    await tester.pumpAndSettle();

    expect(find.text('Your support requests'), findsOneWidget);
    expect(find.text('CUSTOMER SUPPORT'), findsOneWidget);
    expect(
      find.textContaining('The customer portal is not connected yet.'),
      findsOneWidget,
    );
    expect(find.text('Email used for your support request'), findsOneWidget);
    expect(tester.widget<TextField>(find.byType(TextField).first).enabled, isFalse);
    expect(
      tester.widget<FilledButton>(
        find.ancestor(
          of: find.text('Continue with email'),
          matching: find.byType(FilledButton),
        ),
      ).onPressed,
      isNull,
    );
  });
}
