import 'package:material_ui/material_ui.dart';

import '../../domain/entities/dashboard_activity.dart';
import 'dashboard_avatar.dart';

class TeamOverview extends StatelessWidget {
  const TeamOverview({required this.activity, super.key});

  final List<DashboardActivity> activity;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const _SatisfactionCard(),
        const SizedBox(height: 12),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Team activity',
                    style: Theme.of(context).textTheme.titleMedium),
                const SizedBox(height: 4),
                Text(
                  'What your team is up to',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 8),
                ...activity.map(
                  (item) => Padding(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    child: Row(
                      children: [
                        DashboardAvatar(
                          initials: item.initials,
                          tone: item.tone,
                          size: 34,
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                '${item.name} ${item.action}',
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 12),
                              ),
                              Text(
                                item.detail,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: Theme.of(context).textTheme.bodySmall,
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(item.time,
                            style: Theme.of(context).textTheme.bodySmall),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _SatisfactionCard extends StatelessWidget {
  const _SatisfactionCard();

  @override
  Widget build(BuildContext context) {
    const ratings = [(5, 88), (4, 9), (3, 2), (2, 1)];
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Team satisfaction',
                style: Theme.of(context).textTheme.titleMedium),
            Text(
              'Customer feedback this month',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 12),
            const Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(
                  '4.9',
                  style: TextStyle(fontSize: 32, fontWeight: FontWeight.w700),
                ),
                Padding(
                  padding: EdgeInsets.only(bottom: 5),
                  child: Text(' / 5.0'),
                ),
                Spacer(),
                Text('★★★★★', style: TextStyle(color: Color(0xFFE5A82E))),
              ],
            ),
            const SizedBox(height: 10),
            ...ratings.map(
              (rating) => Padding(
                padding: const EdgeInsets.symmetric(vertical: 3),
                child: Row(
                  children: [
                    SizedBox(width: 30, child: Text('${rating.$1} ★')),
                    Expanded(
                      child: LinearProgressIndicator(
                        value: rating.$2 / 100,
                        minHeight: 5,
                        borderRadius: BorderRadius.circular(4),
                        color: const Color(0xFFE5B84E),
                        backgroundColor: const Color(0xFFF1F1F4),
                      ),
                    ),
                    SizedBox(
                      width: 38,
                      child: Text(
                        '${rating.$2}%',
                        textAlign: TextAlign.end,
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
