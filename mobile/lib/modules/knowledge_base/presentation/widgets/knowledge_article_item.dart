import 'package:material_ui/material_ui.dart';

import '../../domain/entities/knowledge_article.dart';

class KnowledgeArticleItem extends StatelessWidget {
  const KnowledgeArticleItem({
    required this.article,
    required this.onOpen,
    required this.onToggleStatus,
    super.key,
  });

  final KnowledgeArticle article;
  final VoidCallback onOpen;
  final VoidCallback onToggleStatus;

  @override
  Widget build(BuildContext context) {
    final isPublished = article.status == KnowledgeArticleStatus.published;
    return Card(
      child: InkWell(
        onTap: onOpen,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 12, 8, 12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.primaryContainer,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(
                  Icons.article_outlined,
                  color: Theme.of(context).colorScheme.primary,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      article.title,
                      style: Theme.of(context).textTheme.titleSmall,
                    ),
                    const SizedBox(height: 4),
                    Text(
                      article.summary,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                    const SizedBox(height: 7),
                    Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      children: [
                        Chip(
                          label: Text(article.category.label),
                          visualDensity: VisualDensity.compact,
                          padding: EdgeInsets.zero,
                        ),
                        Chip(
                          label: Text(isPublished ? 'Published' : 'Draft'),
                          visualDensity: VisualDensity.compact,
                          padding: EdgeInsets.zero,
                        ),
                      ],
                    ),
                    const SizedBox(height: 3),
                    Text(
                      '${article.author} · ${article.updated} · ${article.helpfulCount} helpful',
                      style: Theme.of(context).textTheme.labelSmall,
                    ),
                  ],
                ),
              ),
              IconButton(
                tooltip: isPublished ? 'Move to draft' : 'Publish article',
                onPressed: onToggleStatus,
                icon: Icon(
                  isPublished
                      ? Icons.unpublished_outlined
                      : Icons.check_circle_outline,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
