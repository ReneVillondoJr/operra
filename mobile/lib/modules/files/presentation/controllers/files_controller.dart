import 'package:flutter/foundation.dart';

import '../../data/files.dart';
import '../../domain/entities/workspace_file.dart';

class FilesController extends ChangeNotifier {
  FilesController({List<WorkspaceFile> initialFiles = initialWorkspaceFiles})
      : _files = List.of(initialFiles);

  final List<WorkspaceFile> _files;
  FilesFilter filter = FilesFilter.all;
  String search = '';

  List<WorkspaceFile> get visibleFiles {
    final query = search.trim().toLowerCase();
    return _files.where((file) {
      if (file.trashed) return false;
      if (filter == FilesFilter.shared && !file.shared) return false;
      if (filter == FilesFilter.starred && !file.starred) return false;
      return [
        file.name,
        file.kind.label,
        file.owner,
      ].any((value) => value.toLowerCase().contains(query));
    }).toList();
  }

  int countFor(FilesFilter value) {
    return _files.where((file) {
      if (file.trashed) return false;
      if (value == FilesFilter.shared) return file.shared;
      if (value == FilesFilter.starred) return file.starred;
      return true;
    }).length;
  }

  void setFilter(FilesFilter value) {
    filter = value;
    notifyListeners();
  }

  void setSearch(String value) {
    search = value;
    notifyListeners();
  }

  void uploadFile({required String name, required FileKind kind}) {
    final trimmedName = name.trim();
    if (trimmedName.isEmpty) {
      throw ArgumentError.value(name, 'name', 'File name cannot be empty.');
    }

    _files.insert(
      0,
      WorkspaceFile(
        id: 'file-${DateTime.now().microsecondsSinceEpoch}',
        name: trimmedName,
        kind: kind,
        size: 'Ready',
        owner: 'Sarah Chen',
        updated: 'Just now',
        shared: false,
        starred: false,
        trashed: false,
      ),
    );
    filter = FilesFilter.all;
    search = '';
    notifyListeners();
  }

  void toggleStar(String id) {
    final index = _files.indexWhere((file) => file.id == id);
    if (index < 0) throw StateError('File "$id" was not found.');
    _files[index] = _files[index].copyWith(starred: !_files[index].starred);
    notifyListeners();
  }

  void moveToTrash(String id) {
    final index = _files.indexWhere((file) => file.id == id);
    if (index < 0) throw StateError('File "$id" was not found.');
    _files[index] = _files[index].copyWith(trashed: true);
    notifyListeners();
  }
}
