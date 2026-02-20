import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useUserProfile, useUpdateUserProfile } from '@/hooks/user/use-user-profile';
import { Colors, Palette, BorderRadius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { UpdateUserDto } from '@/data/user/user.dto';
import { useEffect } from 'react';

interface ProfileForm {
  displayName: string;
}

export default function ProfileScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { data: profile, isLoading, error } = useUserProfile();
  const updateProfile = useUpdateUserProfile();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileForm>({
    defaultValues: { displayName: '' },
  });

  useEffect(() => {
    if (profile) {
      reset({ displayName: profile.displayName });
    }
  }, [profile, reset]);

  const onSubmit = (data: ProfileForm) => {
    const updates: UpdateUserDto = { display_name: data.displayName };
    updateProfile.mutate(updates);
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color={Palette.primary.main} />
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText style={{ color: Palette.danger.main }}>
          Failed to load profile. Connect your API to get started.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Profile
        </ThemedText>

        {profile && (
          <ThemedText style={[styles.email, { color: colors.textSecondary }]}>
            {profile.email}
          </ThemedText>
        )}

        <View style={styles.form}>
          <ThemedText style={[styles.label, { color: colors.textSecondary }]}>
            Display Name
          </ThemedText>
          <Controller
            control={control}
            name="displayName"
            rules={{ required: 'Display name is required' }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.backgroundSecondary,
                    color: colors.text,
                    borderColor: errors.displayName ? Palette.danger.main : colors.border,
                  },
                ]}
                placeholder="Your name"
                placeholderTextColor={colors.textSecondary}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.displayName && (
            <ThemedText style={styles.errorText}>{errors.displayName.message}</ThemedText>
          )}

          <Pressable
            style={[
              styles.saveButton,
              (!isDirty || updateProfile.isPending) && styles.buttonDisabled,
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={!isDirty || updateProfile.isPending}
          >
            {updateProfile.isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={styles.saveButtonText}>Save Changes</ThemedText>
            )}
          </Pressable>

          {updateProfile.isSuccess && (
            <ThemedText style={styles.successText}>Profile updated!</ThemedText>
          )}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  title: {
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  email: {
    marginBottom: Spacing.lg,
  },
  form: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
  },
  errorText: {
    color: Palette.danger.main,
    fontSize: 13,
  },
  saveButton: {
    height: 48,
    backgroundColor: Palette.primary.main,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  successText: {
    color: Palette.success.main,
    textAlign: 'center',
  },
});
