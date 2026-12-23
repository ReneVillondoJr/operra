import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/app/app.dart';

void main() {
  testWidgets('files supports filtering, starring, adding, and trashing', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(390, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const OperraApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Files'));
    await tester.pumpAndSettle();

    expect(find.text('Workspace library'), findsOneWidget);
    expect(find.text('Customer onboarding guide.pdf'), findsOneWidget);

    final starredFilter = find.widgetWithText(FilterChip, 'Starred 2');
    await tester.ensureVisible(starredFilter);
    await tester.pumpAndSettle();
    await tester.tap(starredFilter);
    await tester.pumpAndSettle();
    expect(find.text('Resolution metrics.xlsx'), findsOneWidget);

    await tester.tap(find.byTooltip('Remove from starred').first);
    await tester.pumpAndSettle();
    expect(find.text('Customer onboarding guide.pdf'), findsNothing);

    final allFilesFilter = find.widgetWithText(FilterChip, 'All files 5');
    await tester.ensureVisible(allFilesFilter);
    await tester.pumpAndSettle();
    await tester.tap(allFilesFilter);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Upload file').first);
    await tester.pumpAndSettle();
    await tester.enterText(
      find.byType(TextFormField),
      'Mobile quickstart.docx',
    );
    await tester.tap(find.text('Upload file').last);
    await tester.pumpAndSettle();

    expect(find.text('Mobile quickstart.docx'), findsOneWidget);
    expect(find.text('6 shown'), findsOneWidget);

    await tester.tap(find.byTooltip('Move to trash').first);
    await tester.pumpAndSettle();
    expect(find.text('Mobile quickstart.docx'), findsNothing);
    expect(find.text('5 shown'), findsOneWidget);
  });
}
