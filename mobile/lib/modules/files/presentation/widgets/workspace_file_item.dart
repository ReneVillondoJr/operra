import 'package:material_ui/material_ui.dart';

import '../../domain/entities/workspace_file.dart';

class WorkspaceFileItem extends StatelessWidget {
  const WorkspaceFileItem({
    required this.file,
    required this.onToggleStar,
    required this.onMoveToTrash,
    super.key,
  });

  final WorkspaceFile file;
  final VoidCallback onToggleStar;
  final VoidCallback onMoveToTrash;

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    return Card(
      child: ListTile(
        contentPadding: const EdgeInsets.only(left: 14, right: 4),
        leading: DecoratedBox(
          decoration: BoxDecoration(
            color: colorScheme.primaryContainer,
            borderRadius: BorderRadius.circular(10),
          ),
          child: SizedBox(
            width: 40,
            height: 40,
            child: Icon(
              _iconFor(file.kind),
              color: colorScheme.primary,
            ),
          ),
        ),
        title: Text(
          file.name,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: Theme.of(context).textTheme.titleSmall,
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 4),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                '${file.kind.label}${file.shared ? ' · Shared' : ''}',
                style: Theme.of(context).textTheme.labelSmall,
              ),
              const SizedBox(height: 3),
              Text(
                '${file.owner} · ${file.size} · ${file.updated}',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ],
          ),
        ),
        trailing: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            IconButton(
              tooltip: file.starred ? 'Remove from starred' : 'Add to starred',
              onPressed: onToggleStar,
              visualDensity: VisualDensity.compact,
              icon: Icon(
                file.starred ? Icons.star : Icons.star_border,
                color: file.starred ? const Color(0xFFE7A900) : null,
              ),
            ),
            IconButton(
              tooltip: 'Move to trash',
              onPressed: onMoveToTrash,
              visualDensity: VisualDensity.compact,
              icon: const Icon(Icons.delete_outline),
            ),
          ],
        ),
      ),
    );
  }

  IconData _iconFor(FileKind kind) => switch (kind) {
        FileKind.pdf || FileKind.doc => Icons.description_outlined,
        FileKind.sheet => Icons.table_chart_outlined,
        FileKind.image => Icons.image_outlined,
        FileKind.zip => Icons.folder_zip_outlined,
      };
}
