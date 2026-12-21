import 'package:material_ui/material_ui.dart';

import '../core/theme/app_theme.dart';
import '../modules/dashboard/data/repositories/mock_dashboard_repository.dart';
import '../modules/dashboard/presentation/pages/dashboard_page.dart';

class OperraApp extends StatelessWidget {
  const OperraApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Operra',
      theme: AppTheme.light,
      home: DashboardPage(repository: MockDashboardRepository()),
    );
  }
}
