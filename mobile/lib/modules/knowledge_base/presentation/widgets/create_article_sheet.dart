import 'package:material_ui/material_ui.dart';

import '../../domain/entities/knowledge_article.dart';

class CreateArticleSheet extends StatefulWidget {
  const CreateArticleSheet({super.key});

  @override
  State<CreateArticleSheet> createState() => _CreateArticleSheetState();
}

class _CreateArticleSheetState extends State<CreateArticleSheet> {
  final _titleController = TextEditingController();
  final _summaryController = TextEditingController();
  KnowledgeArticleCategory _category = KnowledgeArticleCategory.gettingStarted;

  @override
  void dispose() {
    _titleController.dispose();
    _summaryController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(
        left: 20,
        right: 20,
        top: 8,
        bottom: MediaQuery.viewInsetsOf(context).bottom + 20,
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Create article',
              style: Theme.of(context).textTheme.titleLarge,
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _titleController,
              decoration: const InputDecoration(
                labelText: 'Article title',
              ),
              textInputAction: TextInputAction.next,
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _summaryController,
              decoration: const InputDecoration(
                labelText: 'Summary',
              ),
              maxLines: 4,
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<KnowledgeArticleCategory>(
              initialValue: _category,
              decoration: const InputDecoration(labelText: 'Category'),
              items: KnowledgeArticleCategory.values
                  .map(
                    (category) => DropdownMenuItem(
                      value: category,
                      child: Text(category.label),
                    ),
                  )
                  .toList(),
              onChanged: (value) {
                if (value != null) setState(() => _category = value);
              },
            ),
            const SizedBox(height: 18),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: () => Navigator.of(context).pop((
                  title: _titleController.text,
                  summary: _summaryController.text,
                  category: _category,
                )),
                child: const Text('Create article'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
