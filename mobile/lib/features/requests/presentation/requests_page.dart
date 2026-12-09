import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/widgets/placeholder_tab.dart';
import 'package:rlyfe/features/requests/data/requests_repository.dart';
import 'package:rlyfe/features/requests/domain/blood_request.dart';

part 'requests_page.g.dart';

@riverpod
Future<List<BloodRequest>> requestsList(Ref ref) =>
    ref.watch(requestsRepositoryProvider).list();

/// Minimal list proving the data layer; the real screens (S5–S9) are M3.
class RequestsPage extends ConsumerWidget {
  const RequestsPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final requests = ref.watch(requestsListProvider);
    return PlaceholderTab(
      title: 'Requests',
      icon: Icons.bloodtype,
      milestone: 'M3',
      child: requests.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => Center(child: Text('Could not load requests ($e)')),
        data: (items) => RefreshIndicator(
          onRefresh: () => ref.refresh(requestsListProvider.future),
          child: ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: items.length,
            separatorBuilder: (_, _) => const SizedBox(height: 8),
            itemBuilder: (_, i) {
              final r = items[i];
              return Card(
                child: ListTile(
                  leading: CircleAvatar(child: Text(r.group)),
                  title: Text(r.hospital),
                  subtitle: Text('${r.units} unit(s) · ${r.urgency}'),
                ),
              );
            },
          ),
        ),
      ),
    );
  }
}
