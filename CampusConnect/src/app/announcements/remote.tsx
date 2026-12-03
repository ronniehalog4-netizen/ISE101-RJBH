import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import ActionButton from '@/components/action-button';
import { getAnnouncements } from '../../../services/announcementApi';
import type { ApiPost } from '../../../types/apiPost';

export default function RemoteAnnouncementsScreen() {
  const [items, setItems] = useState<ApiPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestController = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestController.current = controller;

    getAnnouncements(controller.signal)
      .then(result => {
        if (!controller.signal.aborted) {
          setItems(result);
        }
      })
      .catch(requestError => {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Unable to load remote announcements.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
        if (requestController.current === controller) {
          requestController.current = null;
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  const handleRetry = () => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;

    setLoading(true);
    setError('');

    getAnnouncements(controller.signal)
      .then(result => {
        if (!controller.signal.aborted) {
          setItems(result);
        }
      })
      .catch(requestError => {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Unable to load remote announcements.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
        if (requestController.current === controller) {
          requestController.current = null;
        }
      });
  };

  if (loading) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator size="large" color="#174A7E" />
        <Text accessibilityRole="status" style={styles.stateMessage}>
          Loading announcements...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateTitle}>Could not load announcements</Text>
        <Text accessibilityRole="alert" style={styles.errorMessage}>
          {error}
        </Text>
        <ActionButton label="Try again" onPress={handleRetry} />
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateTitle}>No announcements are available.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.listContent}
      data={items}
      keyExtractor={item => String(item.id)}
      ListHeaderComponent={
        <View style={styles.listHeader}>
          <Text style={styles.screenTitle}>Remote Announcements</Text>
          <Text style={styles.subtitle}>
            Sample posts from JSONPlaceholder; these are not real campus announcements.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.postTitle}>{item.title}</Text>
          <Text style={styles.postBody}>{item.body}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  listContent: {
    padding: 20,
  },
  listHeader: {
    marginBottom: 16,
  },
  screenTitle: {
    color: '#111827',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    padding: 18,
  },
  postTitle: {
    color: '#1C2541',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  postBody: {
    color: '#4B5563',
    fontSize: 15,
    lineHeight: 22,
  },
  stateContainer: {
    alignItems: 'center',
    backgroundColor: '#F4F7FB',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  stateTitle: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  stateMessage: {
    color: '#374151',
    fontSize: 16,
    marginTop: 12,
  },
  errorMessage: {
    color: '#B42318',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
});
