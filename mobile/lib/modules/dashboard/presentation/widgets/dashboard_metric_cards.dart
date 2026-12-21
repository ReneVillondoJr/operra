import 'package:material_ui/material_ui.dart';

class DashboardMetricCards extends StatelessWidget {
  const DashboardMetricCards({super.key});

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final columns = constraints.maxWidth < 380 ? 1 : 2;
        return GridView.count(
          crossAxisCount: columns,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          mainAxisSpacing: 12,
          crossAxisSpacing: 12,
          childAspectRatio: columns == 1 ? 2.4 : 1.35,
          children: const [
            _MetricCard(
              title: 'Open conversations',
              value: '128',
              change: '↓ 8.2%',
              comparison: 'vs. 140 last week',
              icon: Icons.inbox_outlined,
              color: Color(0xFF7056D8),
              progress: 0.72,
            ),
            _MetricCard(
              title: 'Avg. first response',
              value: '12m 34s',
              change: '↓ 14.6%',
              comparison: 'vs. 14m 22s last week',
              icon: Icons.schedule_outlined,
              color: Color(0xFF24865A),
              progress: 0.74,
            ),
            _MetricCard(
              title: 'Customer satisfaction',
              value: '98.4%',
              change: '↑ 2.1%',
              comparison: 'vs. 96.3% last month',
              icon: Icons.auto_awesome_outlined,
              color: Color(0xFFB77916),
              progress: 0.984,
            ),
          ],
        );
      },
    );
  }
}

class _MetricCard extends StatelessWidget {
  const _MetricCard({
    required this.title,
    required this.value,
    required this.change,
    required this.comparison,
    required this.icon,
    required this.color,
    required this.progress,
  });

  final String title;
  final String value;
  final String change;
  final String comparison;
  final IconData icon;
  final Color color;
  final double progress;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    title,
                    style: Theme.of(context).textTheme.labelLarge,
                  ),
                ),
                Icon(icon, color: color, size: 20),
              ],
            ),
            const Spacer(),
            Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(
                  value,
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                ),
                const SizedBox(width: 8),
                Text(
                  change,
                  style: TextStyle(
                    color: color,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 3),
            Text(
              comparison,
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 10),
            LinearProgressIndicator(
              value: progress,
              minHeight: 4,
              borderRadius: BorderRadius.circular(4),
              color: color,
              backgroundColor: color.withValues(alpha: 0.12),
            ),
          ],
        ),
      ),
    );
  }
}
