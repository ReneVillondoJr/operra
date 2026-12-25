import 'package:material_ui/material_ui.dart';

import '../../domain/entities/knowledge_article.dart';
import '../controllers/knowledge_base_controller.dart';
import '../widgets/create_article_sheet.dart';
import '../widgets/knowledge_article_item.dart';
import 'knowledge_article_detail_page.dart';

class KnowledgeBasePage extends StatefulWidget {
  const KnowledgeBasePage({super.key});

  @override
  State<KnowledgeBasePage> createState() => _KnowledgeBasePageState();
}

class _KnowledgeBasePageState extends State<KnowledgeBasePage> {
  final _controller = KnowledgeBaseController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _createArticle() async {
    final details = await showModalBottomSheet<
        ({
          String title,
          String summary,
          KnowledgeArticleCategory category,
        })>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (_) => const CreateArticleSheet(),
    );
    if (details == null || !mounted) return;
    try {
      _controller.createArticle(
        title: details.title,
        summary: details.summary,
        category: details.category,
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Article saved as draft')),
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not create article: $error')),
      );
    }
  }

  Future<void> _openArticle(KnowledgeArticle article) async {
    await Navigator.of(context).push<void>(
      MaterialPageRoute(
        builder: (_) => KnowledgeArticleDetailPage(
          article: article,
          onToggleStatus: (status) {
            _controller.toggleStatus(article.id);
            Navigator.of(context).pop();
          },
        ),
      ),
    );
  }

  void _toggleStatus(KnowledgeArticle article) {
    try {
      _controller.toggleStatus(article.id);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            article.status == KnowledgeArticleStatus.published
                ? 'Article moved to draft'
                : 'Article published',
          ),
        ),
      );
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not update article: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) => Scaffold(
        appBar: AppBar(title: const Text('Knowledge base')),
        floatingActionButton: FloatingActionButton.extended(
          onPressed: _createArticle,
          icon: const Icon(Icons.add),
          label: const Text('Create article'),
        ),
        body: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    final articles = _controller.visibleArticles;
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
        Text(
          'Knowledge base',
          style: Theme.of(context).textTheme.headlineSmall,
        ),
        const SizedBox(height: 4),
        Text(
          'Build a trusted library of answers for customers and your support team.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 18),
        TextField(
          onChanged: _controller.setSearch,
          decoration: const InputDecoration(
            hintText: 'Search knowledge base...',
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
                        'Article library',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                    Text(
                      '${articles.length} shown',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: KnowledgeArticleFilter.values.map((filter) {
                      final label = switch (filter) {
                        KnowledgeArticleFilter.all => 'All articles',
                        KnowledgeArticleFilter.published => 'Published',
                        KnowledgeArticleFilter.draft => 'Draft',
                      };
                      return Padding(
                        padding: const EdgeInsets.only(right: 6),
                        child: FilterChip(
                          label: Text(
                            '$label ${_controller.countFor(filter)}',
                          ),
                          selected: _controller.filter == filter,
                          onSelected: (_) => _controller.setFilter(filter),
                          visualDensity: VisualDensity.compact,
                        ),
                      );
                    }).toList(),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 6),
        if (articles.isEmpty)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Text(
                _controller.search.isEmpty
                    ? 'No articles in this view.'
                    : 'No articles match "${_controller.search}".',
                textAlign: TextAlign.center,
              ),
            ),
          )
        else
          ...articles.map(
            (article) => KnowledgeArticleItem(
              article: article,
              onOpen: () => _openArticle(article),
              onToggleStatus: () => _toggleStatus(article),
            ),
          ),
      ],
    );
  }
}
