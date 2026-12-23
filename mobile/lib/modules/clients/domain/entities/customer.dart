class Customer {
  const Customer({
    required this.id,
    required this.initials,
    required this.name,
    required this.company,
    required this.email,
    required this.conversations,
    required this.lastActive,
  });

  final String id;
  final String initials;
  final String name;
  final String company;
  final String email;
  final int conversations;
  final String lastActive;

  Map<String, Object?> toJson() => {
        'id': id,
        'initials': initials,
        'name': name,
        'company': company,
        'email': email,
        'conversations': conversations,
        'lastActive': lastActive,
      };

  factory Customer.fromJson(Map<String, dynamic> json) {
    return Customer(
      id: json['id'] as String,
      initials: json['initials'] as String,
      name: json['name'] as String,
      company: json['company'] as String,
      email: json['email'] as String,
      conversations: json['conversations'] as int,
      lastActive: json['lastActive'] as String,
    );
  }

  factory Customer.create({
    required String name,
    required String company,
    required String email,
  }) {
    final trimmedName = name.trim();
    final initials = trimmedName
        .split(RegExp(r'\s+'))
        .take(2)
        .map((part) => part[0].toUpperCase())
        .join();
    return Customer(
      id: 'customer-${DateTime.now().microsecondsSinceEpoch}',
      initials: initials,
      name: trimmedName,
      company: company.trim(),
      email: email.trim().toLowerCase(),
      conversations: 0,
      lastActive: 'Just now',
    );
  }
}
