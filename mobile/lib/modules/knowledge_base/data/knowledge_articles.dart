import '../domain/entities/knowledge_article.dart';

const initialKnowledgeArticles = [
  KnowledgeArticle(
    id: 'article-1',
    title: 'Getting started with your workspace',
    summary:
        'Set up your team, invite teammates, and create your first support workflow.',
    category: KnowledgeArticleCategory.gettingStarted,
    author: 'Sarah Chen',
    updated: 'Today',
    status: KnowledgeArticleStatus.published,
    helpfulCount: 28,
  ),
  KnowledgeArticle(
    id: 'article-2',
    title: 'Resetting a customer password',
    summary:
        'Guide customers through a secure password reset and verify account recovery.',
    category: KnowledgeArticleCategory.account,
    author: 'Avery Mitchell',
    updated: 'Yesterday',
    status: KnowledgeArticleStatus.published,
    helpfulCount: 16,
  ),
  KnowledgeArticle(
    id: 'article-3',
    title: 'Understanding billing credits',
    summary:
        'Explain credit balances, renewal timing, and which invoices include credits.',
    category: KnowledgeArticleCategory.billing,
    author: 'Jordan Lee',
    updated: 'Oct 18',
    status: KnowledgeArticleStatus.published,
    helpfulCount: 11,
  ),
  KnowledgeArticle(
    id: 'article-4',
    title: 'Troubleshooting the Slack integration',
    summary:
        'A draft checklist for diagnosing missing notifications and reconnecting Slack.',
    category: KnowledgeArticleCategory.integrations,
    author: 'Sofia Kim',
    updated: 'Oct 16',
    status: KnowledgeArticleStatus.draft,
    helpfulCount: 0,
  ),
];
