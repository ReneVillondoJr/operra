import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:operra_mobile/modules/ai_assistant/data/assistants.dart';
import 'package:operra_mobile/modules/ai_assistant/domain/entities/assistant_configuration.dart';
import 'package:operra_mobile/modules/ai_assistant/domain/repositories/assistant_repository.dart';
import 'package:operra_mobile/modules/ai_assistant/presentation/pages/ai_assistant_page.dart';

class _MemoryAssistantRepository implements AssistantRepository {
  final List<AssistantConfiguration> _assistants = [
    ...initialAssistants,
  ];

  @override
  Future<List<AssistantConfiguration>> loadAssistants() async =>
      List.unmodifiable(_assistants);

  @override
  Future<List<AssistantConfiguration>> saveAssistant(
    AssistantConfiguration assistant,
  ) async {
    _assistants.insert(0, assistant);
    return List.unmodifiable(_assistants);
  }

  @override
  Future<List<AssistantConfiguration>> setAssistantStatus(
    String assistantId,
    AssistantStatus status,
  ) async {
    final index =
        _assistants.indexWhere((assistant) => assistant.id == assistantId);
    if (index < 0) throw StateError('Assistant "$assistantId" was not found.');
    _assistants[index] = _assistants[index].withStatus(status);
    return List.unmodifiable(_assistants);
  }
}

void _useMobileViewport(WidgetTester tester) {
  tester.view.physicalSize = const Size(390, 1000);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
}

Future<void> _tapText(WidgetTester tester, String text) async {
  final finder = find.text(text);
  await tester.ensureVisible(finder);
  await tester.pumpAndSettle();
  await tester.tap(finder);
  await tester.pumpAndSettle();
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
  testWidgets('assistant setup validates and saves through all five steps', (
    tester,
  ) async {
    _useMobileViewport(tester);
    final repository = _MemoryAssistantRepository();
    await tester.pumpWidget(
      MaterialApp(home: AiAssistantPage(repository: repository)),
    );
    await tester.pumpAndSettle();

    expect(find.text('Nova'), findsOneWidget);
    await _tapText(tester, 'Create assistant');
    await tester.pumpAndSettle();

    await _tapText(tester, 'Continue');
    expect(
      find.text('Add a name, purpose, and opening greeting to continue.'),
      findsOneWidget,
    );

    await _enterText(tester, find.byType(TextFormField).at(0), 'Sage');
    await _enterText(
      tester,
      find.byType(TextFormField).at(1),
      'Help customers with setup',
    );
    await _enterText(
      tester,
      find.byType(TextFormField).at(2),
      'Hello! How can I help?',
    );
    await _tapText(tester, 'Continue');

    expect(find.text('What can it use to answer?'), findsOneWidget);
    await _tapText(tester, 'Continue');

    expect(find.text('How should it respond?'), findsOneWidget);
    await _enterText(
      tester,
      find.byType(TextFormField).at(0),
      'Use approved sources and be clear.',
    );
    await _enterText(
      tester,
      find.byType(TextFormField).at(1),
      'I will connect you with our team.',
    );
    await _tapText(tester, 'Continue');

    expect(find.text('When should your team step in?'), findsOneWidget);
    await _enterText(
      tester,
      find.byType(TextFormField).first,
      'support@example.com',
    );
    await _tapText(tester, 'Continue');

    expect(find.text('Review your setup'), findsOneWidget);
    expect(find.text('Sage'), findsOneWidget);
    await _tapText(tester, 'Save assistant');

    expect(find.text('Sage is ready'), findsOneWidget);
    await _tapText(tester, 'Back to AI assistant');

    expect(find.text('Sage'), findsOneWidget);
    expect(find.text('Nova'), findsOneWidget);
  });

  testWidgets('assistant status can be changed between active and draft', (
    tester,
  ) async {
    _useMobileViewport(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: AiAssistantPage(repository: _MemoryAssistantRepository()),
      ),
    );
    await tester.pumpAndSettle();

    final statusSwitch = find.byType(Switch).first;
    expect(tester.widget<Switch>(statusSwitch).value, isTrue);
    await tester.tap(statusSwitch);
    await tester.pumpAndSettle();

    expect(tester.widget<Switch>(statusSwitch).value, isFalse);
    expect(find.text('Draft'), findsOneWidget);
  });
}
