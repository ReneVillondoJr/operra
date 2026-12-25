enum KnowledgeArticleStatus { published, draft }

enum KnowledgeArticleCategory { gettingStarted, account, billing, integrations }

extension KnowledgeArticleCategoryLabel on KnowledgeArticleCategory {
  String get label => switch (this) {
        KnowledgeArticleCategory.gettingStarted => 'Getting started',
        KnowledgeArticleCategory.account => 'Account',
        KnowledgeArticleCategory.billing => 'Billing',
        KnowledgeArticleCategory.integrations => 'Integrations',
      };
}

class KnowledgeArticle {
  const KnowledgeArticle({
    required this.id,
    required this.title,
    required this.summary,
    required this.category,
    required this.author,
    required this.updated,
    required this.status,
    required this.helpfulCount,
  });

  final String id;
  final String title;
  final String summary;
  final KnowledgeArticleCategory category;
  final String author;
  final String updated;
  final KnowledgeArticleStatus status;
  final int helpfulCount;

  KnowledgeArticle copyWith({KnowledgeArticleStatus? status}) {
    return KnowledgeArticle(
      id: id,
      title: title,
      summary: summary,
      category: category,
      author: author,
      updated: updated,
      status: status ?? this.status,
      helpfulCount: helpfulCount,
    );
  }
}

enum KnowledgeArticleFilter { all, published, draft }
