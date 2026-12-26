import 'package:flutter/foundation.dart';

import '../../domain/entities/module_definition.dart';
import '../../domain/repositories/module_definition_repository.dart';

class ModuleScaffoldController extends ChangeNotifier {
  ModuleScaffoldController({required ModuleDefinitionRepository repository})
      : _repository = repository;

  final ModuleDefinitionRepository _repository;
  ModuleDefinition? definition;
  bool isLoading = true;
  String? errorMessage;

  Future<void> load(String slug) async {
    isLoading = true;
    errorMessage = null;
    notifyListeners();
    try {
      definition = await _repository.load(slug);
    } catch (error) {
      errorMessage = 'Could not load module scaffold: $error';
    } finally {
      isLoading = false;
      notifyListeners();
    }
  }
}
