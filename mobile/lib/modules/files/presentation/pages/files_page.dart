import 'package:material_ui/material_ui.dart';

import '../../domain/entities/workspace_file.dart';
import '../controllers/files_controller.dart';
import '../widgets/upload_file_sheet.dart';
import '../widgets/workspace_file_item.dart';

class FilesPage extends StatefulWidget {
  const FilesPage({super.key});

  @override
  State<FilesPage> createState() => _FilesPageState();
}

class _FilesPageState extends State<FilesPage> {
  final _controller = FilesController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _uploadFile() async {
    final details =
        await showModalBottomSheet<({String name, FileKind kind})>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (_) => const UploadFileSheet(),
    );
    if (details == null || !mounted) return;

    try {
      _controller.uploadFile(name: details.name, kind: details.kind);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('File uploaded')),
      );
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not upload file: $error')),
      );
    }
  }

  void _toggleStar(WorkspaceFile file) {
    try {
      _controller.toggleStar(file.id);
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not update file: $error')),
      );
    }
  }

  void _moveToTrash(WorkspaceFile file) {
    try {
      _controller.moveToTrash(file.id);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('File moved to trash')),
      );
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not move file to trash: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) => Scaffold(
        appBar: AppBar(title: const Text('Files')),
        floatingActionButton: FloatingActionButton.extended(
          onPressed: _uploadFile,
          icon: const Icon(Icons.upload_file_outlined),
          label: const Text('Upload file'),
        ),
        body: _buildBody(context),
      ),
    );
  }

  Widget _buildBody(BuildContext context) {
    final files = _controller.visibleFiles;
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 100),
      children: [
        Text(
          'TEAM TOOLS',
          style: Theme.of(context).textTheme.labelSmall?.copyWith(
                color: Theme.of(context).colorScheme.primary,
                fontWeight: FontWeight.w700,
                letterSpacing: 1,
              ),
        ),
        const SizedBox(height: 6),
        Text('Files', style: Theme.of(context).textTheme.headlineSmall),
        const SizedBox(height: 4),
        Text(
          'Keep shared support documents and customer attachments organized.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 18),
        TextField(
          onChanged: _controller.setSearch,
          decoration: const InputDecoration(
            hintText: 'Search files...',
            prefixIcon: Icon(Icons.search),
          ),
        ),
        const SizedBox(height: 18),
        Card(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(14, 14, 14, 8),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        'Workspace library',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                    Text(
                      '${files.length} shown',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  'Shared documents and support resources.',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 10),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: FilesFilter.values.map((filter) {
                      final label = switch (filter) {
                        FilesFilter.all => 'All files',
                        FilesFilter.shared => 'Shared',
                        FilesFilter.starred => 'Starred',
                      };
                      return Padding(
                        padding: const EdgeInsets.only(right: 6),
                        child: FilterChip(
                          label: Text('$label ${_controller.countFor(filter)}'),
                          selected: _controller.filter == filter,
                          onSelected: (_) => _controller.setFilter(filter),
                          visualDensity: VisualDensity.compact,
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 6),
              ],
            ),
          ),
        ),
        if (files.isEmpty)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Text(
                _controller.search.isEmpty
                    ? 'No files in this view.'
                    : 'No files match "${_controller.search}".',
                textAlign: TextAlign.center,
              ),
            ),
          )
        else
          ...files.map(
            (file) => WorkspaceFileItem(
              file: file,
              onToggleStar: () => _toggleStar(file),
              onMoveToTrash: () => _moveToTrash(file),
            ),
          ),
      ],
    );
  }
}
