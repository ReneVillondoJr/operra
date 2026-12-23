import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../../domain/entities/customer.dart';
import '../../domain/repositories/customer_repository.dart';
import '../customers.dart';

class SharedPreferencesCustomerRepository implements CustomerRepository {
  SharedPreferencesCustomerRepository({
    SharedPreferencesAsync? preferences,
    this.organizationSlug = 'northstar-studio',
  }) : _preferences = preferences ?? SharedPreferencesAsync();

  static const _storageKeyPrefix = 'operra-customers:';

  final SharedPreferencesAsync _preferences;
  final String organizationSlug;

  String get _storageKey => '$_storageKeyPrefix$organizationSlug';

  @override
  Future<List<Customer>> loadCustomers() async {
    final stored = await _preferences.getString(_storageKey);
    if (stored == null) return List.unmodifiable(initialCustomers);

    final decoded = jsonDecode(stored);
    if (decoded is! List) {
      throw const FormatException('Saved customer data must be a list.');
    }

    return List.unmodifiable(
      decoded.map(
        (item) => Customer.fromJson(Map<String, dynamic>.from(item as Map)),
      ),
    );
  }

  @override
  Future<List<Customer>> createCustomer(Customer customer) async {
    final customers = await loadCustomers();
    final emailExists = customers.any(
      (item) => item.email.toLowerCase() == customer.email.toLowerCase(),
    );
    if (emailExists) {
      throw StateError('A customer with this email already exists.');
    }

    final updated = [customer, ...customers];
    await _preferences.setString(
      _storageKey,
      jsonEncode(updated.map((item) => item.toJson()).toList()),
    );
    return List.unmodifiable(updated);
  }
}
