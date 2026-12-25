import 'package:material_ui/material_ui.dart';

import '../core/theme/app_theme.dart';
import '../modules/ai_assistant/data/repositories/shared_preferences_assistant_repository.dart';
import '../modules/ai_assistant/presentation/pages/ai_assistant_page.dart';
import '../modules/clients/data/repositories/shared_preferences_customer_repository.dart';
import '../modules/clients/presentation/pages/clients_page.dart';
import '../modules/customer_portal/presentation/pages/customer_portal_page.dart';
import '../modules/files/presentation/pages/files_page.dart';
import '../modules/dashboard/data/repositories/mock_dashboard_repository.dart';
import '../modules/dashboard/presentation/pages/dashboard_page.dart';
import '../modules/inbox/data/repositories/mock_inbox_repository.dart';
import '../modules/inbox/presentation/pages/inbox_page.dart';
import '../modules/knowledge_base/presentation/pages/knowledge_base_page.dart';

class OperraApp extends StatelessWidget {
  const OperraApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Operra',
      theme: AppTheme.light,
      home: Builder(
        builder: (context) => DashboardPage(
          repository: MockDashboardRepository(),
          onOpenInbox: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => InboxPage(
                  repository: MockInboxRepository(),
                ),
              ),
            );
          },
          onOpenAiAssistant: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => AiAssistantPage(
                  repository: SharedPreferencesAssistantRepository(),
                ),
              ),
            );
          },
          onOpenClients: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => ClientsPage(
                  repository: SharedPreferencesCustomerRepository(),
                ),
              ),
            );
          },
          onOpenCustomerPortal: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => const CustomerPortalPage(),
              ),
            );
          },
          onOpenFiles: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => const FilesPage(),
              ),
            );
          },
          onOpenKnowledgeBase: () {
            Navigator.of(context).push(
              MaterialPageRoute<void>(
                builder: (_) => const KnowledgeBasePage(),
              ),
            );
          },
        ),
      ),
    );
  }
}
