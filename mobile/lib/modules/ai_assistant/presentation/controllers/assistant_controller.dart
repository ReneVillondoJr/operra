import 'package:flutter/foundation.dart';

import '../../domain/entities/assistant_configuration.dart';
import '../../domain/repositories/assistant_repository.dart';

class AssistantController extends ChangeNotifier {
  AssistantController({required AssistantRepository repository})
      : _repository = repository;

  final AssistantRepository _repository;
  List<AssistantConfiguration> assistants = const [];
  bool isLoading = true;
  String? errorMessage;

  Future<void> load() async {
    isLoading = true;
    errorMessage = null;
    notifyListeners();
    try {
      assistants = await _repository.loadAssistants();
    } catch (error) {
      errorMessage = 'Could not load assistants: $error';
    } finally {
      isLoading = false;
      notifyListeners();
    }
  }

  Future<void> saveAssistant(AssistantConfiguration assistant) async {
    assistants = await _repository.saveAssistant(assistant);
    notifyListeners();
  }

  Future<void> setAssistantStatus(
    AssistantConfiguration assistant,
    AssistantStatus status,
  ) async {
    assistants = await _repository.setAssistantStatus(assistant.id, status);
    notifyListeners();
  }
}
