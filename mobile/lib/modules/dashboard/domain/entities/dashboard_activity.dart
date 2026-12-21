import 'dashboard_ticket.dart';

class DashboardActivity {
  const DashboardActivity({
    required this.initials,
    required this.tone,
    required this.name,
    required this.action,
    required this.detail,
    required this.time,
  });

  final String initials;
  final AvatarTone tone;
  final String name;
  final String action;
  final String detail;
  final String time;
}
