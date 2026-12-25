import 'package:flutter/foundation.dart';

import '../../data/knowledge_articles.dart';
import '../../domain/entities/knowledge_article.dart';

class KnowledgeBaseController extends ChangeNotifier {
  KnowledgeBaseController({
    List<KnowledgeArticle> initialArticles = initialKnowledgeArticles,
  }) : _articles = List.of(initialArticles);

  final List<KnowledgeArticle> _articles;
  KnowledgeArticleFilter filter = KnowledgeArticleFilter.all;
  String search = '';

  List<KnowledgeArticle> get visibleArticles {
    final query = search.trim().toLowerCase();
    return _articles.where((article) {
      if (filter == KnowledgeArticleFilter.published &&
          article.status != KnowledgeArticleStatus.published) {
        return false;
      }
      if (filter == KnowledgeArticleFilter.draft &&
          article.status != KnowledgeArticleStatus.draft) {
        return false;
      }
      return [
        article.title,
        article.summary,
        article.category.label,
        article.author,
      ].any((value) => value.toLowerCase().contains(query));
    }).toList();
  }

  int countFor(KnowledgeArticleFilter value) {
    return _articles.where((article) {
      if (value == KnowledgeArticleFilter.published) {
        return article.status == KnowledgeArticleStatus.published;
      }
      if (value == KnowledgeArticleFilter.draft) {
        return article.status == KnowledgeArticleStatus.draft;
      }
      return true;
    }).length;
  }

  void setFilter(KnowledgeArticleFilter value) {
    filter = value;
    notifyListeners();
  }

  void setSearch(String value) {
    search = value;
    notifyListeners();
  }

  void createArticle({
    required String title,
    required String summary,
    required KnowledgeArticleCategory category,
  }) {
    final trimmedTitle = title.trim();
    final trimmedSummary = summary.trim();
    if (trimmedTitle.isEmpty) {
      throw ArgumentError.value(
          title, 'title', 'Article title cannot be empty.');
    }
    if (trimmedSummary.isEmpty) {
      throw ArgumentError.value(
          summary, 'summary', 'Article summary cannot be empty.');
    }
    _articles.insert(
      0,
      KnowledgeArticle(
        id: 'article-${DateTime.now().microsecondsSinceEpoch}',
        title: trimmedTitle,
        summary: trimmedSummary,
        category: category,
        author: 'Sarah Chen',
        updated: 'Just now',
        status: KnowledgeArticleStatus.draft,
        helpfulCount: 0,
      ),
    );
    filter = KnowledgeArticleFilter.all;
    search = '';
    notifyListeners();
  }

  void toggleStatus(String id) {
    final index = _articles.indexWhere((article) => article.id == id);
    if (index < 0) throw StateError('Article "$id" was not found.');
    final status = _articles[index].status == KnowledgeArticleStatus.published
        ? KnowledgeArticleStatus.draft
        : KnowledgeArticleStatus.published;
    _articles[index] = _articles[index].copyWith(status: status);
    notifyListeners();
  }
}
