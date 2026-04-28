import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardResponse } from '../api';

type DashboardScreenProps = {
  dashboard: DashboardResponse;
  email: string;
  phoneNumber: string;
  role: string;
  onOpenDay: (day: string) => void;
  onLogout: () => void;
};

const toneColors = {
  positive: '#2B6E4D',
  negative: '#A24141',
  neutral: '#6B635C',
} as const;

export function DashboardScreen({ dashboard, email, phoneNumber, role, onOpenDay, onLogout }: DashboardScreenProps) {
  return (
    <View style={[styles.card, styles.shell]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{dashboard.message}</Text>
          <Text style={styles.subtitle}>{email}</Text>
        </View>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>{role.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.identityStrip}>
        <View>
          <Text style={styles.identityLabel}>User ID</Text>
          <Text style={styles.identityValue}>{dashboard.user_id}</Text>
        </View>
        <View>
          <Text style={styles.identityLabel}>Phone</Text>
          <Text style={styles.identityValue}>{phoneNumber}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Portfolio summary</Text>
        <View style={styles.summaryGrid}>
          {dashboard.summary.map((metric) => (
            <View key={metric.label} style={styles.summaryCard}>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={[styles.metricTrend, { color: toneColors[metric.tone] }]}>{metric.trend}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>7-day performance</Text>
        <View style={styles.dayGrid}>
          {dashboard.daily_cards.map((card) => (
            <Pressable key={card.day} onPress={() => onOpenDay(card.day)} style={styles.dayCard}>
              <Text style={styles.dayTitle}>{card.day}</Text>
              <Text style={styles.dayValue}>Invested {card.invested}</Text>
              <Text style={styles.dayValue}>Returns {card.returns}</Text>
              <View style={[styles.profitPill, { backgroundColor: `${toneColors[card.tone]}18` }]}>
                <Text style={[styles.profitPillText, { color: toneColors[card.tone] }]}>{card.profit_or_loss}</Text>
              </View>
              <Text style={styles.dayHint}>Open villages</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable onPress={onLogout} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFDFC',
    borderRadius: 28,
    padding: 22,
    boxShadow: '0px 18px 40px rgba(47, 36, 31, 0.08)',
  },
  shell: { gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  roleBadge: { backgroundColor: '#365C9A', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, alignSelf: 'flex-start' },
  roleBadgeText: { color: '#FFFDFC', fontSize: 12, fontWeight: '700' },
  identityStrip: { borderRadius: 20, padding: 18, backgroundColor: '#F2ECE2', flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  identityLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#726960', marginBottom: 4 },
  identityValue: { fontSize: 15, fontWeight: '700', color: '#1E1A17' },
  section: { gap: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#241A15' },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  summaryCard: { borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 22, padding: 18, backgroundColor: '#FFFCF7', minWidth: 180, flexGrow: 1 },
  metricLabel: { fontSize: 14, color: '#554E48', marginBottom: 8 },
  metricValue: { fontSize: 30, lineHeight: 36, fontWeight: '800', marginBottom: 8, color: '#365C9A' },
  metricTrend: { fontSize: 13, lineHeight: 19, fontWeight: '600' },
  dayGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  dayCard: { width: 180, borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 22, padding: 18, backgroundColor: '#FFFCF7', gap: 10 },
  dayTitle: { fontSize: 17, fontWeight: '700', color: '#1F1A17' },
  dayValue: { fontSize: 14, color: '#2A2420' },
  profitPill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  profitPillText: { fontSize: 13, fontWeight: '700' },
  dayHint: { fontSize: 12, fontWeight: '700', color: '#365C9A', textTransform: 'uppercase', letterSpacing: 0.8 },
  secondaryButton: { marginTop: 8, borderRadius: 16, paddingVertical: 15, alignItems: 'center', backgroundColor: '#E9DFD3' },
  secondaryButtonText: { fontSize: 15, fontWeight: '700', color: '#332C28' },
});