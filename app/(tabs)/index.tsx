import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/hooks/auth/use-auth';
import { Colors, Palette, BorderRadius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { logout, loading } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.content}>
          <ThemedText type="title">Welcome</ThemedText>
          <ThemedText style={{ color: colors.textSecondary }}>
            Your app template is ready. Start building!
          </ThemedText>
        </ThemedView>

        <Pressable
          style={[styles.logoutButton, loading && styles.buttonDisabled]}
          onPress={logout}
          disabled={loading}
        >
          <ThemedText style={styles.logoutText}>
            {loading ? 'Signing out...' : 'Log Out'}
          </ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  logoutButton: {
    height: 48,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Palette.danger.main,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  logoutText: {
    color: Palette.danger.main,
    fontSize: 16,
    fontWeight: '600',
  },
});
