import 'package:material_ui/material_ui.dart';

import '../../../module_scaffold/data/repositories/static_module_definition_repository.dart';
import '../../../module_scaffold/presentation/pages/module_scaffold_page.dart';

class ReportsPage extends StatelessWidget {
  const ReportsPage({super.key});

  @override
  Widget build(BuildContext context) => const ModuleScaffoldPage(
        slug: 'reports',
        repository: StaticModuleDefinitionRepository(),
      );
}
