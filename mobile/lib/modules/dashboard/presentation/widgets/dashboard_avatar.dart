import 'package:material_ui/material_ui.dart';

import '../../domain/entities/dashboard_ticket.dart';

class DashboardAvatar extends StatelessWidget {
  const DashboardAvatar({
    required this.initials,
    required this.tone,
    this.size = 38,
    super.key,
  });

  final String initials;
  final AvatarTone tone;
  final double size;

  @override
  Widget build(BuildContext context) {
    final colors = switch (tone) {
      AvatarTone.peach => (const Color(0xFFFFE8DC), const Color(0xFF9A4D2B)),
      AvatarTone.lavender => (
          const Color(0xFFEDE7FF),
          const Color(0xFF5941A8),
        ),
      AvatarTone.mint => (const Color(0xFFE0F4E9), const Color(0xFF26714A)),
      AvatarTone.blue => (const Color(0xFFE3EDFF), const Color(0xFF345D9D)),
    };
    return CircleAvatar(
      radius: size / 2,
      backgroundColor: colors.$1,
      child: Text(
        initials,
        style: TextStyle(
          color: colors.$2,
          fontSize: size * 0.29,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }
}
