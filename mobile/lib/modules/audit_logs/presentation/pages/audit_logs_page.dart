import 'package:material_ui/material_ui.dart';

import '../../../module_scaffold/data/repositories/static_module_definition_repository.dart';
import '../../../module_scaffold/presentation/pages/module_scaffold_page.dart';

class AuditLogsPage extends StatelessWidget {
  const AuditLogsPage({super.key});

  @override
  Widget build(BuildContext context) => const ModuleScaffoldPage(
        slug: 'audit-logs',
        repository: StaticModuleDefinitionRepository(),
      );
}
