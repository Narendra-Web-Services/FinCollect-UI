import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type VillageEditorScreenProps = {
  title: string;
  value: string;
  busy: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
  onBack: () => void;
};

export function VillageEditorScreen({ title, value, busy, onChange, onSave, onBack }: VillageEditorScreenProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headerRow}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>Update the village details and save changes.</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Village name</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Village name"
          placeholderTextColor="#8D7D70"
          style={styles.input}
        />
        <Pressable onPress={onSave} disabled={busy} style={[styles.primaryButton, busy && styles.buttonDisabled]}>
          <Text style={styles.primaryButtonText}>Save village</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { gap: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { backgroundColor: '#E9DFD3', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  backButtonText: { color: '#332C28', fontWeight: '700' },
  title: { fontSize: 28, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  card: { backgroundColor: '#FFFDFC', borderRadius: 28, padding: 22, gap: 12, boxShadow: '0px 18px 40px rgba(47, 36, 31, 0.08)' },
  label: { fontSize: 13, color: '#4C3A2F', marginBottom: 8, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#DDCDBE', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#1F1A17', backgroundColor: '#FFFCF7' },
  primaryButton: { backgroundColor: '#1E2A24', borderRadius: 18, paddingVertical: 16, alignItems: 'center' },
  primaryButtonText: { color: '#FFF8EF', fontSize: 15, fontWeight: '700' },
  buttonDisabled: { opacity: 0.7 },
});