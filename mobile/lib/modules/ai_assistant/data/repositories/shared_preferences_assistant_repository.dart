import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../../domain/entities/assistant_configuration.dart';
import '../../domain/repositories/assistant_repository.dart';
import '../assistants.dart';

class SharedPreferencesAssistantRepository implements AssistantRepository {
  SharedPreferencesAssistantRepository({
    SharedPreferencesAsync? preferences,
    this.organizationSlug = 'northstar-studio',
  }) : _preferences = preferences ?? SharedPreferencesAsync();

  static const _storageKeyPrefix = 'operra-ai-assistants:';

  final SharedPreferencesAsync _preferences;
  final String organizationSlug;

  String get _storageKey => '$_storageKeyPrefix$organizationSlug';

  @override
  Future<List<AssistantConfiguration>> loadAssistants() async {
    final stored = await _preferences.getString(_storageKey);
    if (stored == null) return List.unmodifiable(initialAssistants);

    final decoded = jsonDecode(stored);
    if (decoded is! List) {
      throw const FormatException('Saved assistant data must be a list.');
    }

    return List.unmodifiable(
      decoded.map(
        (item) => AssistantConfiguration.fromJson(
          Map<String, dynamic>.from(item as Map),
        ),
      ),
    );
  }

  @override
  Future<List<AssistantConfiguration>> saveAssistant(
    AssistantConfiguration assistant,
  ) async {
    final assistants = [assistant, ...await loadAssistants()];
    await _save(assistants);
    return List.unmodifiable(assistants);
  }

  @override
  Future<List<AssistantConfiguration>> setAssistantStatus(
    String assistantId,
    AssistantStatus status,
  ) async {
    final assistants = await loadAssistants();
    final assistantExists = assistants.any((item) => item.id == assistantId);
    if (!assistantExists) {
      throw StateError('Assistant "$assistantId" was not found.');
    }

    final updated = assistants
        .map(
          (item) =>
              item.id == assistantId ? item.withStatus(status) : item,
        )
        .toList();
    await _save(updated);
    return List.unmodifiable(updated);
  }

  Future<void> _save(List<AssistantConfiguration> assistants) {
    return _preferences.setString(
      _storageKey,
      jsonEncode(assistants.map((item) => item.toJson()).toList()),
    );
  }
}
