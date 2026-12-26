import 'package:material_ui/material_ui.dart';

import '../../domain/repositories/module_definition_repository.dart';
import '../controllers/module_scaffold_controller.dart';

class ModuleScaffoldPage extends StatefulWidget {
  const ModuleScaffoldPage({
    required this.slug,
    required this.repository,
    super.key,
  });

  final String slug;
  final ModuleDefinitionRepository repository;

  @override
  State<ModuleScaffoldPage> createState() => _ModuleScaffoldPageState();
}

class _ModuleScaffoldPageState extends State<ModuleScaffoldPage> {
  late final ModuleScaffoldController _controller;

  @override
  void initState() {
    super.initState();
    _controller = ModuleScaffoldController(repository: widget.repository)
      ..load(widget.slug);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) => Scaffold(
        appBar: AppBar(
          title: Text(_controller.definition?.title ?? 'Module'),
        ),
        body: _buildBody(context),
      ),
    );
  }

  Widget _buildBody(BuildContext context) {
    if (_controller.isLoading) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_controller.errorMessage != null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(_controller.errorMessage!, textAlign: TextAlign.center),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: () => _controller.load(widget.slug),
                child: const Text('Try again'),
              ),
            ],
          ),
        ),
      );
    }

    final definition = _controller.definition!;
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Text(
          definition.areaLabel,
          style: Theme.of(context).textTheme.labelSmall?.copyWith(
                color: Theme.of(context).colorScheme.primary,
                fontWeight: FontWeight.w700,
                letterSpacing: 1,
              ),
        ),
        const SizedBox(height: 6),
        Text(
          definition.title,
          style: Theme.of(context).textTheme.headlineSmall,
        ),
        const SizedBox(height: 4),
        Text(
          definition.description,
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 18),
        const Card(
          child: Padding(
            padding: EdgeInsets.all(18),
            child: Text(
              'This mobile module is scaffolded. Add its feature-specific '
              'repository, controller behavior, and widgets here.',
            ),
          ),
        ),
      ],
    );
  }
}
