import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Announcement } from '../../../types/announcement';

const announcements: Announcement[] = [
  { id: 'a1', title: 'Enrollment reminders', category: 'Academic', read: false },
  { id: 'a2', title: 'Campus orientation', category: 'Events', read: true },
  { id: 'a3', title: 'Library schedule', category: 'Notice', read: false },
  { id: 'a4', title: 'Career fair registration', category: 'Events', read: false },
  { id: 'a5', title: 'Wellness center hours', category: 'Notice', read: true },
];

export default function AnnouncementDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const announcementId = Array.isArray(id) ? id[0] : id;
  const announcement = announcements.find(item => item.id === announcementId);

  if (!announcementId || !announcement) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Announcement not found</Text>
        <Text style={styles.message}>
          We could not find the announcement you requested. Please choose a valid campus update.
        </Text>
        <Link href="/" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Back to home</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Campus update</Text>
      <Text style={styles.title}>{announcement.title}</Text>
      <Text style={styles.meta}>Category: {announcement.category}</Text>
      <Text style={styles.meta}>Status: {announcement.read ? 'Read' : 'Unread'}</Text>

      <View style={styles.detailCard}>
        <Text style={styles.detailLabel}>Details</Text>
        <Text style={styles.detailText}>
          This announcement is available for the selected item. Use this page to review the note
          and return to the main list when finished.
        </Text>
      </View>

      <Link href="/" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Back to announcements</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
    marginBottom: 20,
  },
  meta: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 18,
    marginTop: 18,
    marginBottom: 22,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4B5563',
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#174A7E',
    borderRadius: 10,
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
