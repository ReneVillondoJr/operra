import '../domain/entities/customer.dart';

final initialCustomers = <Customer>[
  const Customer(
    id: 'customer-jl',
    initials: 'JL',
    name: 'Jamie Lee',
    company: 'Northstar Studio',
    email: 'jamie@northstar.studio',
    conversations: 3,
    lastActive: '4 min ago',
  ),
  const Customer(
    id: 'customer-am',
    initials: 'AM',
    name: 'Alex Morgan',
    company: 'Forma Health',
    email: 'alex@forma.health',
    conversations: 2,
    lastActive: '18 min ago',
  ),
  const Customer(
    id: 'customer-sk',
    initials: 'SK',
    name: 'Sam Kim',
    company: 'Meridian Labs',
    email: 'sam@meridianlabs.com',
    conversations: 1,
    lastActive: '32 min ago',
  ),
  const Customer(
    id: 'customer-dp',
    initials: 'DP',
    name: 'Drew Parker',
    company: 'Atlas & Co.',
    email: 'drew@atlasand.co',
    conversations: 2,
    lastActive: '1 hr ago',
  ),
];
