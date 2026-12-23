import 'package:flutter/foundation.dart';

import '../../domain/entities/customer.dart';
import '../../domain/repositories/customer_repository.dart';

class CustomerController extends ChangeNotifier {
  CustomerController({required CustomerRepository repository})
      : _repository = repository;

  final CustomerRepository _repository;
  List<Customer> customers = const [];
  String search = '';
  bool isLoading = true;
  String? errorMessage;

  List<Customer> get visibleCustomers {
    final query = search.trim().toLowerCase();
    if (query.isEmpty) return customers;
    return customers
        .where(
          (customer) => [
            customer.name,
            customer.company,
            customer.email,
          ].any((value) => value.toLowerCase().contains(query)),
        )
        .toList();
  }

  Future<void> load() async {
    isLoading = true;
    errorMessage = null;
    notifyListeners();
    try {
      customers = await _repository.loadCustomers();
    } catch (error) {
      errorMessage = 'Could not load customers: $error';
    } finally {
      isLoading = false;
      notifyListeners();
    }
  }

  void setSearch(String value) {
    search = value;
    notifyListeners();
  }

  Future<void> createCustomer(Customer customer) async {
    customers = await _repository.createCustomer(customer);
    notifyListeners();
  }
}
