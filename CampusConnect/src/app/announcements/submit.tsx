import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import ActionButton from '@/components/action-button';
import { useAnnouncementContext } from '@/context/AnnouncementContext';

type FormErrors = {
  title?: string;
  description?: string;
};

export default function SubmitAnnouncementScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const { submittedCount, recordSubmission } = useAnnouncementContext();

  useEffect(() => {
    console.log('Announcement form mounted');
    return () => {
      console.log('Announcement form unmounted');
    };
  }, []);

  const handleSubmit = () => {
    const nextErrors: FormErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Enter an announcement title.';
    }
    if (!description.trim()) {
      nextErrors.description = 'Enter a description.';
    } else if (description.trim().length < 10) {
      nextErrors.description = 'Use at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage('Please correct the highlighted fields.');
      return;
    }

    recordSubmission();
    setMessage('Announcement draft submitted successfully.');
  };

  const handleReset = () => {
    setTitle('');
    setDescription('');
    setErrors({});
    setMessage('');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Submit an Announcement</Text>
      <Text style={styles.count}>Submitted announcements: {submittedCount}</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Announcement title</Text>
        <TextInput
          accessibilityLabel="Announcement title"
          accessibilityHint={errors.title}
          value={title}
          onChangeText={value => {
            setTitle(value);
            setErrors(current => ({ ...current, title: undefined }));
            setMessage('');
          }}
          placeholder="e.g., Campus clean-up drive"
          style={styles.input}
          returnKeyType="next"
        />
        {errors.title ? (
          <Text accessibilityRole="alert" style={styles.error}>
            {errors.title}
          </Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Details</Text>
        <TextInput
          accessibilityLabel="Announcement details"
          accessibilityHint={errors.description}
          value={description}
          onChangeText={value => {
            setDescription(value);
            setErrors(current => ({ ...current, description: undefined }));
            setMessage('');
          }}
          placeholder="Describe the event and who should attend"
          multiline
          textAlignVertical="top"
          style={[styles.input, styles.descriptionInput]}
        />
        {errors.description ? (
          <Text accessibilityRole="alert" style={styles.error}>
            {errors.description}
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <View style={styles.action}>
          <ActionButton label="Submit announcement" onPress={handleSubmit} />
        </View>
        <View style={styles.action}>
          <ActionButton label="Reset" onPress={handleReset} />
        </View>
      </View>

      <Text accessibilityRole="status" style={styles.message}>
        {message}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  container: {
    flexGrow: 1,
    padding: 24,
  },
  title: {
    color: '#111827',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
  },
  count: {
    color: '#4B5563',
    fontSize: 15,
    marginBottom: 24,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#9CA3AF',
    borderRadius: 10,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  descriptionInput: {
    minHeight: 140,
  },
  error: {
    color: '#B42318',
    fontSize: 14,
    marginTop: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  action: {
    flex: 1,
  },
  message: {
    color: '#174A7E',
    fontSize: 15,
    marginTop: 18,
  },
});
