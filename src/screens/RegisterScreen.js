import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useAuth } from '../context/AuthContext';
import theme from '../theme/theme';
import { validateRegisterForm } from '../utils/validation';

const { colors, fonts, spacing } = theme;

export default function RegisterScreen({
  onNavigateToLogin,
}) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const companyRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleRegister = async () => {
    setAuthError('');
    const nextErrors = validateRegisterForm({
      name,
      email,
      phone,
      companyName,
      password,
      confirmPassword,
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      try {
        setIsSubmitting(true);
        await register({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          companyName: companyName.trim(),
          password,
        });
      } catch (err) {
        setAuthError(err.message || 'Registration failed. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Get started with FleetPulse for your fleet
          </Text>
        </View>

        <View style={styles.form}>
          <AppInput
            label="Full Name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              clearError('name');
            }}
            placeholder="John Doe"
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            error={errors.name}
          />

          <AppInput
            inputRef={emailRef}
            label="Email"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              clearError('email');
            }}
            placeholder="you@company.com"
            keyboardType="email-address"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
            error={errors.email}
          />

          <AppInput
            inputRef={phoneRef}
            label="Phone"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              clearError('phone');
            }}
            placeholder="+1 (555) 123-4567"
            keyboardType="phone-pad"
            returnKeyType="next"
            onSubmitEditing={() => companyRef.current?.focus()}
            error={errors.phone}
          />

          <AppInput
            inputRef={companyRef}
            label="Company Name"
            value={companyName}
            onChangeText={(text) => {
              setCompanyName(text);
              clearError('companyName');
            }}
            placeholder="Acme Logistics"
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            error={errors.companyName}
          />

          <AppInput
            inputRef={passwordRef}
            label="Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              clearError('password');
            }}
            placeholder="Create a password"
            secureTextEntry
            returnKeyType="next"
            onSubmitEditing={() => confirmPasswordRef.current?.focus()}
            error={errors.password}
          />

          <AppInput
            inputRef={confirmPasswordRef}
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              clearError('confirmPassword');
            }}
            placeholder="Re-enter your password"
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={handleRegister}
            error={errors.confirmPassword}
          />

          {authError ? <Text style={styles.authError}>{authError}</Text> : null}

          <AppButton
            title="Register"
            onPress={handleRegister}
            loading={isSubmitting}
            style={styles.registerButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onNavigateToLogin}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fonts.size.xxl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fonts.size.md,
    color: colors.textSecondary,
    lineHeight: fonts.size.md * fonts.lineHeight.normal,
  },
  form: {
    marginBottom: spacing.lg,
  },
  registerButton: {
    marginTop: spacing.sm,
  },
  authError: {
    color: colors.danger,
    fontSize: fonts.size.sm,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
  loginLink: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
});
