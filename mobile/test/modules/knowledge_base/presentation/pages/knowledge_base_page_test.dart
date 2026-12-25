import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/app/app.dart';

void main() {
  testWidgets('knowledge base supports filtering, creating, and publishing', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(390, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Knowledge base'));
    await tester.pumpAndSettle();

    expect(find.text('Knowledge base'), findsWidgets);
    expect(find.text('Article library'), findsOneWidget);
    expect(
      find.text('Getting started with your workspace'),
      findsOneWidget,
    );

    final draftFilter = find.widgetWithText(FilterChip, 'Draft 1');
    await tester.ensureVisible(draftFilter);
    await tester.pumpAndSettle();
    await tester.tap(draftFilter);
    await tester.pumpAndSettle();
    expect(
      find.text('Troubleshooting the Slack integration'),
      findsOneWidget,
    );

    await tester.tap(find.byTooltip('Publish article').first);
    await tester.pumpAndSettle();

    final allFilter = find.widgetWithText(FilterChip, 'All articles 4');
    await tester.ensureVisible(allFilter);
    await tester.pumpAndSettle();
    await tester.tap(allFilter);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Create article').first);
    await tester.pumpAndSettle();

    await tester.enterText(
      find.byType(TextFormField).at(0),
      'Mobile password recovery',
    );
    await tester.enterText(
      find.byType(TextFormField).at(1),
      'A mobile-friendly recovery checklist.',
    );
    await tester.tap(find.text('Create article').last);
    await tester.pumpAndSettle();

    expect(find.text('Mobile password recovery'), findsOneWidget);
    expect(find.text('5 shown'), findsOneWidget);
  });
}
