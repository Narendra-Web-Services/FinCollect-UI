import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Customer, Village } from '../api';

type VillageCustomersScreenProps = {
  village: Village;
  customers: Customer[];
  onBack: () => void;
  onOpenCustomer: (customer: Customer) => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customer: Customer) => void;
  onAddCustomer: () => void;
};

export function VillageCustomersScreen({
  village,
  customers,
  onBack,
  onOpenCustomer,
  onEditCustomer,
  onDeleteCustomer,
  onAddCustomer,
}: VillageCustomersScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.shell}>
      <View style={styles.headerRow}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <View style={styles.headerTextWrap}>
          <Text style={styles.title}>{village.name}</Text>
          <Text style={styles.subtitle}>{village.day} village customers</Text>
        </View>
        <Pressable onPress={onAddCustomer} style={styles.addIconButton}>
          <Text style={styles.addIconText}>+</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Customers</Text>
        <View style={styles.listWrap}>
          {customers.length === 0 ? <Text style={styles.emptyText}>No customers in this village yet.</Text> : null}
          {customers.map((customer) => (
            <View key={customer.id} style={styles.customerCard}>
              <Pressable onPress={() => onOpenCustomer(customer)} style={styles.customerMain}>
                <Text style={styles.customerName}>{customer.full_name}</Text>
                <Text style={styles.customerMeta}>{customer.external_customer_id} | {customer.phone_number}</Text>
              </Pressable>
              <View style={styles.actionRow}>
                <Pressable onPress={() => onEditCustomer(customer)} style={styles.inlineButton}><Text style={styles.inlineButtonText}>Edit</Text></Pressable>
                <Pressable onPress={() => onDeleteCustomer(customer)} style={styles.inlineButton}><Text style={styles.inlineButtonText}>Delete</Text></Pressable>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  shell: { gap: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { backgroundColor: '#E9DFD3', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  backButtonText: { color: '#332C28', fontWeight: '700' },
  headerTextWrap: { flex: 1 },
  addIconButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#1E2A24', alignItems: 'center', justifyContent: 'center' },
  addIconText: { color: '#FFF8EF', fontSize: 24, lineHeight: 24, fontWeight: '700' },
  title: { fontSize: 28, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  card: { backgroundColor: '#FFFDFC', borderRadius: 28, padding: 22, gap: 12, boxShadow: '0px 18px 40px rgba(47, 36, 31, 0.08)' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#241A15' },
  listWrap: { gap: 10 },
  emptyText: { fontSize: 14, color: '#6B635C' },
  customerCard: { borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 20, padding: 16, backgroundColor: '#FFFCF7', flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  customerMain: { flex: 1 },
  customerName: { fontSize: 17, fontWeight: '700', color: '#241A15' },
  customerMeta: { fontSize: 13, color: '#6B635C', marginTop: 4 },
  actionRow: { flexDirection: 'row', gap: 8 },
  inlineButton: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 12, backgroundColor: '#E9DFD3' },
  inlineButtonText: { fontSize: 13, fontWeight: '700', color: '#332C28' },
});