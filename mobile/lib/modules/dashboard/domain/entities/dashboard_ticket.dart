enum TicketPriority { high, normal, urgent }

enum TicketStatus { open, inProgress }

enum TicketFilter { all, mine, unassigned, urgent }

enum AvatarTone { peach, lavender, mint, blue }

class DashboardTicket {
  const DashboardTicket({
    required this.initials,
    required this.tone,
    required this.name,
    required this.company,
    required this.subject,
    required this.id,
    required this.time,
    required this.priority,
    required this.status,
    required this.assignee,
  });

  final String initials;
  final AvatarTone tone;
  final String name;
  final String company;
  final String subject;
  final String id;
  final String time;
  final TicketPriority priority;
  final TicketStatus status;
  final String? assignee;

  DashboardTicket copyWith({String? assignee}) {
    return DashboardTicket(
      initials: initials,
      tone: tone,
      name: name,
      company: company,
      subject: subject,
      id: id,
      time: time,
      priority: priority,
      status: status,
      assignee: assignee,
    );
  }
}
