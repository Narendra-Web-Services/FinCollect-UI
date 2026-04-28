import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthResponse } from '../api';

type SubscriptionScreenProps = {
  session: AuthResponse;
  onLogout: () => void;
};

export function SubscriptionScreen({ session, onLogout }: SubscriptionScreenProps) {
  return (
    <View style={styles.shell}>
      <View style={[styles.glowLarge, styles.nonInteractive]} />
      <View style={[styles.glowSmall, styles.nonInteractive]} />

      <View style={styles.card}>
        <Text style={styles.kicker}>Subscription required</Text>
        <Text style={styles.title}>Choose a plan to unlock your dashboard</Text>
        <Text style={styles.subtitle}>
          {session.user.full_name}, your account is active but there is no subscription attached yet. Once a subscription is available,
          this login will take you directly to the dashboard.
        </Text>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryLabel}>Account</Text>
          <Text style={styles.summaryValue}>{session.user.email}</Text>
          <Text style={styles.summaryMeta}>Role: {session.user.role}</Text>
        </View>

        <View style={styles.planCard}>
          <Text style={styles.planTitle}>Starter Subscription</Text>
          <Text style={styles.planPrice}>$19/month</Text>
          <Text style={styles.planText}>Dashboard access, account insights, and customer activity tracking.</Text>
        </View>

        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Subscription activation coming soon</Text>
        </Pressable>

        <Pressable onPress={onLogout} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    minHeight: 640,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  glowLarge: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#CDE1B8',
    top: -78,
    right: -100,
    opacity: 0.48,
  },
  glowSmall: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#F4C9A9',
    left: -88,
    bottom: -36,
    opacity: 0.5,
  },
  nonInteractive: {
    pointerEvents: 'none',
  },
  card: {
    backgroundColor: 'rgba(255, 252, 247, 0.96)',
    borderRadius: 32,
    paddingHorizontal: 26,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: 'rgba(113, 87, 67, 0.12)',
    boxShadow: '0px 24px 60px rgba(72, 52, 38, 0.16)',
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: '#59714A',
    marginBottom: 10,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '700',
    color: '#201713',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 24,
    color: '#66574D',
  },
  summaryBox: {
    marginTop: 24,
    borderRadius: 20,
    backgroundColor: '#F4EFE6',
    padding: 18,
    gap: 4,
  },
  summaryLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#7A6E65',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#241A15',
  },
  summaryMeta: {
    fontSize: 14,
    color: '#66574D',
  },
  planCard: {
    marginTop: 18,
    borderRadius: 22,
    backgroundColor: '#FFF8EF',
    borderWidth: 1,
    borderColor: '#E2D4C5',
    padding: 20,
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#241A15',
  },
  planPrice: {
    marginTop: 8,
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
    color: '#567046',
  },
  planText: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
    color: '#66574D',
  },
  primaryButton: {
    marginTop: 20,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#567046',
  },
  primaryButtonText: {
    color: '#FFF8EF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 12,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8DDD0',
  },
  secondaryButtonText: {
    color: '#332C28',
    fontSize: 15,
    fontWeight: '700',
  },
});