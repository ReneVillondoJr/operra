import '../entities/assistant_configuration.dart';

abstract interface class AssistantRepository {
  Future<List<AssistantConfiguration>> loadAssistants();

  Future<List<AssistantConfiguration>> saveAssistant(
    AssistantConfiguration assistant,
  );

  Future<List<AssistantConfiguration>> setAssistantStatus(
    String assistantId,
    AssistantStatus status,
  );
}
