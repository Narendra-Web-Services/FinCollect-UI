import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CustomerDetail, InstallmentStatus } from '../api';

type CustomerDetailScreenProps = {
  detail: CustomerDetail;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const statusColors: Record<InstallmentStatus, string> = {
  paid: '#2B8A57',
  partial: '#D6A21D',
  skipped: '#B64141',
  pending: '#8A817A',
};

export function CustomerDetailScreen({ detail, onBack, onEdit, onDelete }: CustomerDetailScreenProps) {
  const { customer } = detail;

  return (
    <ScrollView contentContainerStyle={styles.shell}>
      <View style={styles.headerRow}>
        <Pressable onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>Back</Text></Pressable>
        <View style={styles.headerTextWrap}>
          <Text style={styles.title}>{customer.full_name}</Text>
          <Text style={styles.subtitle}>{customer.external_customer_id}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Customer details</Text>
        <View style={styles.amountHero}>
          <View style={styles.amountHeroCell}>
            <Text style={styles.amountHeroLabel}>Amount he has to pay</Text>
            <Text style={styles.amountHeroValue}>${customer.installment_amount}</Text>
          </View>
          <View style={styles.amountHeroCell}>
            <Text style={styles.amountHeroLabel}>Total scheduled</Text>
            <Text style={styles.amountHeroValue}>${customer.installment_amount * customer.installment_count}</Text>
          </View>
        </View>
        <View style={styles.detailsGrid}>
          <Detail label="Phone" value={customer.phone_number} />
          <Detail label="Address" value={customer.address} />
          <Detail label="Amount lent" value={`$${customer.amount_lent}`} />
          <Detail label="Payment type" value={customer.payment_type} />
          <Detail label="Installment amount" value={`$${customer.installment_amount}`} />
          <Detail label="Installment count" value={String(customer.installment_count)} />
          <Detail label="Image" value={customer.image_url ?? 'Not provided'} />
          <Detail label="Aadhaar" value={customer.aadhar_number} />
        </View>
        <View style={styles.actionRow}>
          <Pressable onPress={onEdit} style={styles.inlineButton}><Text style={styles.inlineButtonText}>Edit</Text></Pressable>
          <Pressable onPress={onDelete} style={styles.inlineButton}><Text style={styles.inlineButtonText}>Delete</Text></Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Installment overview</Text>
        <View style={styles.statsGrid}>
          <StatCard label="Paid" value={detail.installments_paid} tone="#2B8A57" />
          <StatCard label="Left" value={detail.installments_left} tone="#365C9A" />
          <StatCard label="Skipped" value={detail.installments_skipped} tone="#B64141" />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Installment calendar</Text>
        <View style={styles.calendarGrid}>
          {detail.calendar.map((entry) => (
            <View key={`${entry.due_date}-${entry.status}`} style={[styles.calendarCell, { borderColor: statusColors[entry.status] }]}> 
              <Text style={styles.calendarDate}>{entry.due_date}</Text>
              <Text style={styles.calendarMeta}>Due ${entry.amount_due}</Text>
              <Text style={styles.calendarMeta}>Paid ${entry.amount_paid}</Text>
              <View style={[styles.statusPill, { backgroundColor: `${statusColors[entry.status]}18` }]}>
                <Text style={[styles.statusPillText, { color: statusColors[entry.status] }]}>{entry.status}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={styles.legendRow}>
          <Legend label="Paid" color="#2B8A57" />
          <Legend label="Partial" color="#D6A21D" />
          <Legend label="Skipped" color="#B64141" />
        </View>
      </View>
    </ScrollView>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailItem}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function StatCard({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color: tone }]}>{value}</Text>
    </View>
  );
}

function Legend({ label, color }: { label: string; color: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { gap: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { backgroundColor: '#E9DFD3', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  backButtonText: { color: '#332C28', fontWeight: '700' },
  headerTextWrap: { flex: 1 },
  title: { fontSize: 28, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  card: { backgroundColor: '#FFFDFC', borderRadius: 28, padding: 22, gap: 14, boxShadow: '0px 18px 40px rgba(47, 36, 31, 0.08)' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#241A15' },
  amountHero: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  amountHeroCell: { minWidth: 180, flexGrow: 1, borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 18, padding: 16, backgroundColor: '#F7F1E8' },
  amountHeroLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#726960', marginBottom: 6 },
  amountHeroValue: { fontSize: 24, fontWeight: '800', color: '#1F1A17' },
  detailsGrid: { gap: 12 },
  detailItem: { borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 18, padding: 14, backgroundColor: '#FFFCF7' },
  detailLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: '#726960', marginBottom: 4 },
  detailValue: { fontSize: 15, fontWeight: '700', color: '#241A15' },
  actionRow: { flexDirection: 'row', gap: 10 },
  inlineButton: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, backgroundColor: '#E9DFD3' },
  inlineButtonText: { fontSize: 13, fontWeight: '700', color: '#332C28' },
  statsGrid: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  statCard: { minWidth: 120, flexGrow: 1, borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 20, padding: 18, backgroundColor: '#FFFCF7' },
  statLabel: { fontSize: 13, color: '#6B635C', marginBottom: 8 },
  statValue: { fontSize: 28, fontWeight: '800' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  calendarCell: { width: 180, borderWidth: 2, borderRadius: 20, padding: 16, backgroundColor: '#FFFCF7', gap: 8 },
  calendarDate: { fontSize: 15, fontWeight: '700', color: '#241A15' },
  calendarMeta: { fontSize: 13, color: '#66574D' },
  statusPill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  statusPillText: { fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  legendRow: { flexDirection: 'row', gap: 16, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 999 },
  legendText: { fontSize: 13, color: '#66574D' },
});