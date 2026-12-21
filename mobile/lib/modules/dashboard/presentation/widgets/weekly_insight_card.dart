import 'package:material_ui/material_ui.dart';

class WeeklyInsightCard extends StatelessWidget {
  const WeeklyInsightCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      color: const Color(0xFFF2EFFF),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Icon(Icons.auto_awesome, color: Color(0xFF7056D8)),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'YOUR WEEKLY INSIGHT',
                    style: Theme.of(context).textTheme.labelSmall?.copyWith(
                          color: const Color(0xFF7056D8),
                          fontWeight: FontWeight.w700,
                          letterSpacing: 1,
                        ),
                  ),
                  const SizedBox(height: 5),
                  Text(
                    'You’re resolving tickets 18% faster this week.',
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Your team’s first response time is at a 30-day best.',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const Padding(
                    padding: EdgeInsets.only(top: 8),
                    child: Text(
                      'See your insights  →',
                      style: TextStyle(
                        color: Color(0xFF7056D8),
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
