import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useAuth } from '@/hooks/auth/use-auth';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AppleSignInButton } from '@/components/auth/apple-sign-in-button';
import { Colors, BorderRadius, Spacing, Palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { login, signUp, loading, error } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      if (isSignUp) {
        const needsConfirmation = await signUp(data.email, data.password);
        if (needsConfirmation) {
          setConfirmationSent(true);
          setIsSignUp(false);
        }
      } else {
        await login(data.email, data.password);
      }
    } catch {
      // Error is already set in useAuth
    }
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
            {isSignUp ? 'Sign up to get started' : 'Sign in to continue'}
          </ThemedText>

          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              rules={{
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.backgroundSecondary,
                      color: colors.text,
                      borderColor: errors.email ? Palette.danger.main : colors.border,
                    },
                  ]}
                  placeholder="Email"
                  placeholderTextColor={colors.textSecondary}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.email && (
              <ThemedText style={styles.errorText}>{errors.email.message}</ThemedText>
            )}

            <Controller
              control={control}
              name="password"
              rules={{
                required: 'Password is required',
                ...(isSignUp && {
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters',
                  },
                }),
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.backgroundSecondary,
                      color: colors.text,
                      borderColor: errors.password ? Palette.danger.main : colors.border,
                    },
                  ]}
                  placeholder="Password"
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.password && (
              <ThemedText style={styles.errorText}>{errors.password.message}</ThemedText>
            )}

            {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}

            {confirmationSent && (
              <ThemedText style={styles.successText}>
                Check your email to confirm your account, then log in.
              </ThemedText>
            )}

            <Pressable
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSubmit(onSubmit)}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.buttonText}>
                  {isSignUp ? 'Sign Up' : 'Log In'}
                </ThemedText>
              )}
            </Pressable>

            {Platform.OS === 'ios' && (
              <View style={styles.dividerContainer}>
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                <ThemedText style={[styles.dividerText, { color: colors.textSecondary }]}>
                  or
                </ThemedText>
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              </View>
            )}

            {Platform.OS === 'ios' && <AppleSignInButton />}
          </View>

          <Pressable onPress={() => setIsSignUp(!isSignUp)} style={styles.toggleButton}>
            <ThemedText style={{ color: colors.textSecondary }}>
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <ThemedText style={{ color: Palette.primary.main }}>
                {isSignUp ? 'Log In' : 'Sign Up'}
              </ThemedText>
            </ThemedText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  title: {
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  form: {
    gap: Spacing.md,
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
    marginTop: -Spacing.sm,
  },
  button: {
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
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 14,
  },
  successText: {
    color: Palette.success.main,
    fontSize: 14,
    textAlign: 'center',
  },
  toggleButton: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
});
