import '../entities/module_definition.dart';

abstract interface class ModuleDefinitionRepository {
  Future<ModuleDefinition> load(String slug);
}
