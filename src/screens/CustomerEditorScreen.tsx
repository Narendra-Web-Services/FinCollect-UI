import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { CustomerPayload, PaymentType, Village } from '../api';

type CustomerEditorScreenProps = {
  village: Village;
  title: string;
  form: CustomerPayload;
  busy: boolean;
  onBack: () => void;
  onChangeForm: <K extends keyof CustomerPayload>(field: K, value: CustomerPayload[K]) => void;
  onSave: () => void;
};

const paymentTypes: PaymentType[] = ['daily', 'weekly', 'monthly', 'yearly'];

export function CustomerEditorScreen({ village, title, form, busy, onBack, onChangeForm, onSave }: CustomerEditorScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.shell}>
      <View style={styles.headerRow}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <View style={styles.headerTextWrap}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{village.name} | {village.day}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <TextInput value={form.full_name} onChangeText={(value) => onChangeForm('full_name', value)} placeholder="Full name" placeholderTextColor="#8D7D70" style={styles.input} />
        <TextInput value={form.address} onChangeText={(value) => onChangeForm('address', value)} placeholder="Address" placeholderTextColor="#8D7D70" style={styles.input} multiline />
        <TextInput value={String(form.amount_lent || '')} onChangeText={(value) => onChangeForm('amount_lent', Number(value) || 0)} placeholder="Amount lent" placeholderTextColor="#8D7D70" keyboardType="numeric" style={styles.input} />
        <View style={styles.pillRow}>
          {paymentTypes.map((type) => (
            <Pressable key={type} onPress={() => onChangeForm('payment_type', type)} style={[styles.pill, form.payment_type === type && styles.pillActive]}>
              <Text style={[styles.pillText, form.payment_type === type && styles.pillTextActive]}>{type}</Text>
            </Pressable>
          ))}
        </View>
        <TextInput value={String(form.installment_amount || '')} onChangeText={(value) => onChangeForm('installment_amount', Number(value) || 0)} placeholder="Amount he has to pay" placeholderTextColor="#8D7D70" keyboardType="numeric" style={styles.input} />
        <TextInput value={String(form.installment_count || '')} onChangeText={(value) => onChangeForm('installment_count', Number(value) || 0)} placeholder="No. of installments" placeholderTextColor="#8D7D70" keyboardType="numeric" style={styles.input} />
        <TextInput value={form.phone_number} onChangeText={(value) => onChangeForm('phone_number', value)} placeholder="Phone number" placeholderTextColor="#8D7D70" style={styles.input} />
        <TextInput value={form.image_url ?? ''} onChangeText={(value) => onChangeForm('image_url', value || null)} placeholder="Image URL" placeholderTextColor="#8D7D70" style={styles.input} />
        <TextInput value={form.aadhar_number} onChangeText={(value) => onChangeForm('aadhar_number', value)} placeholder="Aadhaar details" placeholderTextColor="#8D7D70" style={styles.input} />
        <TextInput value={form.aadhar_image_url ?? ''} onChangeText={(value) => onChangeForm('aadhar_image_url', value || null)} placeholder="Aadhaar image URL" placeholderTextColor="#8D7D70" style={styles.input} />
        <Pressable onPress={onSave} disabled={busy} style={[styles.primaryButton, busy && styles.buttonDisabled]}>
          <Text style={styles.primaryButtonText}>Save customer</Text>
        </Pressable>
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
  title: { fontSize: 28, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  card: { backgroundColor: '#FFFDFC', borderRadius: 28, padding: 22, gap: 12, boxShadow: '0px 18px 40px rgba(47, 36, 31, 0.08)' },
  input: { borderWidth: 1, borderColor: '#DDCDBE', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#1F1A17', backgroundColor: '#FFFCF7' },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { borderWidth: 1, borderColor: '#D8C9BC', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#FFFCF7' },
  pillActive: { backgroundColor: '#2A315B', borderColor: '#2A315B' },
  pillText: { color: '#40352D', fontWeight: '600', textTransform: 'capitalize' },
  pillTextActive: { color: '#FFF8EF' },
  primaryButton: { backgroundColor: '#1E2A24', borderRadius: 18, paddingVertical: 16, alignItems: 'center' },
  primaryButtonText: { color: '#FFF8EF', fontSize: 15, fontWeight: '700' },
  buttonDisabled: { opacity: 0.7 },
});