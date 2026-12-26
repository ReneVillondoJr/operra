enum ModuleArea {
  workspace,
  administration,
}

class ModuleDefinition {
  const ModuleDefinition({
    required this.slug,
    required this.title,
    required this.description,
    required this.area,
  });

  final String slug;
  final String title;
  final String description;
  final ModuleArea area;

  String get areaLabel => switch (area) {
        ModuleArea.workspace => 'WORKSPACE',
        ModuleArea.administration => 'ADMINISTRATION',
      };
}
