import 'package:material_ui/material_ui.dart';

import '../../domain/entities/customer.dart';
import '../../domain/repositories/customer_repository.dart';
import '../controllers/customer_controller.dart';
import '../widgets/create_customer_sheet.dart';
import '../widgets/customer_list_item.dart';

class ClientsPage extends StatefulWidget {
  const ClientsPage({required this.repository, super.key});

  final CustomerRepository repository;

  @override
  State<ClientsPage> createState() => _ClientsPageState();
}

class _ClientsPageState extends State<ClientsPage> {
  late final CustomerController _controller;

  @override
  void initState() {
    super.initState();
    _controller = CustomerController(repository: widget.repository)..load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _createCustomer() async {
    final customer = await showModalBottomSheet<Customer>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (_) => const CreateCustomerSheet(),
    );
    if (customer == null || !mounted) return;

    try {
      await _controller.createCustomer(customer);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('${customer.name} added')),
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Could not create customer: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) => Scaffold(
        appBar: AppBar(title: const Text('Customers')),
        floatingActionButton: FloatingActionButton.extended(
          onPressed: _createCustomer,
          icon: const Icon(Icons.add),
          label: const Text('Create customer'),
        ),
        body: _buildBody(),
      ),
    );
  }

  Widget _buildBody() {
    if (_controller.isLoading && _controller.customers.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_controller.errorMessage != null && _controller.customers.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                _controller.errorMessage!,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: _controller.load,
                child: const Text('Try again'),
              ),
            ],
          ),
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: _controller.load,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 100),
        children: [
          Text(
            'WORKSPACE DIRECTORY',
            style: Theme.of(context).textTheme.labelSmall?.copyWith(
                  color: Theme.of(context).colorScheme.primary,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1,
                ),
          ),
          const SizedBox(height: 6),
          Text(
            'Customers',
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 4),
          Text(
            'People who have contacted your support team.',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
          const SizedBox(height: 18),
          TextField(
            onChanged: _controller.setSearch,
            decoration: const InputDecoration(
              hintText: 'Search customers...',
              prefixIcon: Icon(Icons.search),
            ),
          ),
          const SizedBox(height: 16),
          Row(
            children: [
              Expanded(
                child: Text(
                  'Customer directory',
                  style: Theme.of(context).textTheme.titleMedium,
                ),
              ),
              Text(
                '${_controller.visibleCustomers.length}',
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ],
          ),
          const SizedBox(height: 10),
          if (_controller.visibleCustomers.isEmpty)
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Text(
                  _controller.search.isEmpty
                      ? 'No customers yet. Create a customer to get started.'
                      : 'No customers match "${_controller.search}".',
                  textAlign: TextAlign.center,
                ),
              ),
            )
          else
            ..._controller.visibleCustomers.map(
              (customer) => CustomerListItem(customer: customer),
            ),
        ],
      ),
    );
  }
}
