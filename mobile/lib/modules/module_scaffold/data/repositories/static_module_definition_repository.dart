import '../../domain/entities/module_definition.dart';
import '../../domain/repositories/module_definition_repository.dart';

class StaticModuleDefinitionRepository implements ModuleDefinitionRepository {
  const StaticModuleDefinitionRepository();

  static const _definitions = <String, ModuleDefinition>{
    'tickets': ModuleDefinition(
      slug: 'tickets',
      title: 'Tickets',
      description:
          'Track customer requests through clear ownership and resolution steps.',
      area: ModuleArea.workspace,
    ),
    'members': ModuleDefinition(
      slug: 'members',
      title: 'Members',
      description: 'Manage workspace access, roles, and team invitations.',
      area: ModuleArea.workspace,
    ),
    'projects': ModuleDefinition(
      slug: 'projects',
      title: 'Projects',
      description: 'Organize customer work and support initiatives.',
      area: ModuleArea.workspace,
    ),
    'automations': ModuleDefinition(
      slug: 'automations',
      title: 'Automations',
      description:
          'Route conversations and reduce repetitive work with team rules.',
      area: ModuleArea.workspace,
    ),
    'reports': ModuleDefinition(
      slug: 'reports',
      title: 'Reports',
      description:
          'Understand conversation volume, response times, and team workload.',
      area: ModuleArea.workspace,
    ),
    'integrations': ModuleDefinition(
      slug: 'integrations',
      title: 'Integrations',
      description: 'Connect the services your team uses to support customers.',
      area: ModuleArea.workspace,
    ),
    'organizations': ModuleDefinition(
      slug: 'organizations',
      title: 'Organizations',
      description: 'Review customer organizations and the workspaces they use.',
      area: ModuleArea.administration,
    ),
    'platform': ModuleDefinition(
      slug: 'platform',
      title: 'Platform',
      description: 'Review platform-wide workspace activity and operations.',
      area: ModuleArea.administration,
    ),
    'billing': ModuleDefinition(
      slug: 'billing',
      title: 'Billing',
      description:
          'Review invoices, payment methods, and account billing status.',
      area: ModuleArea.administration,
    ),
    'subscriptions': ModuleDefinition(
      slug: 'subscriptions',
      title: 'Subscriptions',
      description:
          'Manage plan assignments and subscription lifecycle changes.',
      area: ModuleArea.administration,
    ),
    'audit-logs': ModuleDefinition(
      slug: 'audit-logs',
      title: 'Audit logs',
      description: 'Review important account and workspace activity over time.',
      area: ModuleArea.administration,
    ),
    'notifications': ModuleDefinition(
      slug: 'notifications',
      title: 'Notifications',
      description:
          'Manage product alerts and delivery preferences for your team.',
      area: ModuleArea.administration,
    ),
    'settings': ModuleDefinition(
      slug: 'settings',
      title: 'Settings',
      description: 'Configure account and workspace preferences.',
      area: ModuleArea.administration,
    ),
  };

  @override
  Future<ModuleDefinition> load(String slug) async {
    final definition = _definitions[slug];
    if (definition == null) {
      throw StateError('No mobile scaffold is registered for "$slug".');
    }
    return definition;
  }
}
