import '../entities/customer.dart';

abstract interface class CustomerRepository {
  Future<List<Customer>> loadCustomers();

  Future<List<Customer>> createCustomer(Customer customer);
}
