import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

/**
 * Custom GPS Vehicle Illustration built with pure React Native views.
 */
function GpsVehicleIllustration() {
  return (
    <View style={styles.illustrationWrapper}>
      {/* Outer radar/signal rings */}
      <View style={[styles.signalRing, styles.signalRingOuter]} />
      <View style={[styles.signalRing, styles.signalRingInner]} />

      {/* GPS Pin Badge */}
      <View style={styles.gpsPin}>
        <View style={styles.gpsPinDot} />
      </View>

      {/* Stylized Fleet Vehicle */}
      <View style={styles.vehicleContainer}>
        {/* Cab & Cargo */}
        <View style={styles.vehicleBody}>
          <View style={styles.cargoBox}>
            <View style={styles.cargoStripe} />
          </View>
          <View style={styles.cab}>
            <View style={styles.windshield} />
          </View>
        </View>
        {/* Wheels */}
        <View style={styles.wheelsRow}>
          <View style={styles.wheel}>
            <View style={styles.wheelHub} />
          </View>
          <View style={styles.wheel}>
            <View style={styles.wheelHub} />
          </View>
        </View>
      </View>

      {/* Road / Route Line */}
      <View style={styles.road}>
        <View style={styles.roadDash} />
        <View style={styles.roadDash} />
        <View style={styles.roadDash} />
      </View>
    </View>
  );
}

export default function WelcomeScreen({ onLogin, onRegister }) {
  return (
    <View style={styles.container}>
      {/* Header / Brand */}
      <View style={styles.header}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoBadgeText}>FP</Text>
        </View>
        <Text style={styles.brandName}>FleetPulse</Text>
        <Text style={styles.tagline}>Smart Fleet Management Made Simple</Text>
      </View>

      {/* Center Illustration */}
      <View style={styles.illustrationSection}>
        <GpsVehicleIllustration />
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={onLogin}
          activeOpacity={0.85}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.registerButton]}
          onPress={onRegister}
          activeOpacity={0.85}
        >
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  logoBadgeText: {
    color: colors.textInverse,
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    letterSpacing: 1,
  },
  brandName: {
    fontSize: fonts.size.xxxl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    letterSpacing: 0.5,
  },
  tagline: {
    marginTop: spacing.xs,
    fontSize: fonts.size.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fonts.size.md * fonts.lineHeight.normal,
  },
  illustrationSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationWrapper: {
    width: 240,
    height: 220,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
    overflow: 'hidden',
  },
  signalRing: {
    position: 'absolute',
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: colors.secondaryLight,
  },
  signalRingOuter: {
    width: 190,
    height: 190,
    opacity: 0.25,
  },
  signalRingInner: {
    width: 130,
    height: 130,
    opacity: 0.45,
  },
  gpsPin: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  gpsPinDot: {
    width: 10,
    height: 10,
    borderRadius: borderRadius.full,
    backgroundColor: colors.textInverse,
  },
  vehicleContainer: {
    alignItems: 'center',
  },
  vehicleBody: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  cargoBox: {
    width: 82,
    height: 46,
    backgroundColor: colors.primary,
    borderTopLeftRadius: borderRadius.sm,
    borderTopRightRadius: borderRadius.xs,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  cargoStripe: {
    height: 6,
    borderRadius: borderRadius.xs,
    backgroundColor: colors.secondary,
  },
  cab: {
    width: 36,
    height: 36,
    backgroundColor: colors.primaryLight,
    borderTopRightRadius: borderRadius.md,
    borderBottomRightRadius: borderRadius.xs,
    marginLeft: 2,
    padding: 5,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  windshield: {
    width: 18,
    height: 14,
    backgroundColor: colors.background,
    borderTopRightRadius: borderRadius.xs,
  },
  wheelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 96,
    marginTop: -8,
  },
  wheel: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.full,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.card,
  },
  wheelHub: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.border,
  },
  road: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: 170,
    height: 6,
    marginTop: spacing.sm,
    backgroundColor: colors.divider,
    borderRadius: borderRadius.full,
  },
  roadDash: {
    width: 24,
    height: 2,
    backgroundColor: colors.textMuted,
    borderRadius: borderRadius.full,
  },
  actions: {
    gap: spacing.md,
  },
  button: {
    height: 52,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButton: {
    backgroundColor: colors.primary,
    ...shadows.md,
  },
  loginButtonText: {
    color: colors.textInverse,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semiBold,
  },
  registerButton: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  registerButtonText: {
    color: colors.primary,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semiBold,
  },
});
