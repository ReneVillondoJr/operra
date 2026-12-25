import 'package:material_ui/material_ui.dart';

import '../../domain/entities/knowledge_article.dart';

class KnowledgeArticleDetailPage extends StatelessWidget {
  const KnowledgeArticleDetailPage({
    required this.article,
    required this.onToggleStatus,
    super.key,
  });

  final KnowledgeArticle article;
  final ValueChanged<KnowledgeArticleStatus> onToggleStatus;

  @override
  Widget build(BuildContext context) {
    final isPublished = article.status == KnowledgeArticleStatus.published;
    return Scaffold(
      appBar: AppBar(title: const Text('Knowledge article')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 32),
        children: [
          Text(
            article.category.label.toUpperCase(),
            style: Theme.of(context).textTheme.labelSmall?.copyWith(
                  color: Theme.of(context).colorScheme.primary,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1,
                ),
          ),
          const SizedBox(height: 8),
          Text(
            article.title,
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 10),
          Text(
            '${article.author} · ${article.updated} · '
            '${isPublished ? 'Published' : 'Draft'}',
            style: Theme.of(context).textTheme.bodySmall,
          ),
          const SizedBox(height: 20),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Article summary',
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    article.summary,
                    style: Theme.of(context).textTheme.bodyLarge,
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            child: FilledButton.icon(
              onPressed: () => onToggleStatus(
                isPublished
                    ? KnowledgeArticleStatus.draft
                    : KnowledgeArticleStatus.published,
              ),
              icon: Icon(
                isPublished
                    ? Icons.unpublished_outlined
                    : Icons.check_circle_outline,
              ),
              label: Text(isPublished ? 'Move to draft' : 'Publish article'),
            ),
          ),
        ],
      ),
    );
  }
}
