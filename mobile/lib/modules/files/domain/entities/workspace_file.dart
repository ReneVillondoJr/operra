enum FileKind { pdf, doc, sheet, image, zip }

extension FileKindLabel on FileKind {
  String get label => switch (this) {
        FileKind.pdf => 'PDF',
        FileKind.doc => 'DOC',
        FileKind.sheet => 'SHEET',
        FileKind.image => 'IMAGE',
        FileKind.zip => 'ZIP',
      };

  String get uploadLabel => switch (this) {
        FileKind.pdf => 'PDF',
        FileKind.doc => 'Document',
        FileKind.sheet => 'Spreadsheet',
        FileKind.image => 'Image',
        FileKind.zip => 'Archive',
      };
}

enum FilesFilter { all, shared, starred }

class WorkspaceFile {
  const WorkspaceFile({
    required this.id,
    required this.name,
    required this.kind,
    required this.size,
    required this.owner,
    required this.updated,
    required this.shared,
    required this.starred,
    required this.trashed,
  });

  final String id;
  final String name;
  final FileKind kind;
  final String size;
  final String owner;
  final String updated;
  final bool shared;
  final bool starred;
  final bool trashed;

  WorkspaceFile copyWith({bool? starred, bool? trashed}) {
    return WorkspaceFile(
      id: id,
      name: name,
      kind: kind,
      size: size,
      owner: owner,
      updated: updated,
      shared: shared,
      starred: starred ?? this.starred,
      trashed: trashed ?? this.trashed,
    );
  }
}
