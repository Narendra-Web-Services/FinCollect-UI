import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Village } from '../api';

type VillagesScreenProps = {
  selectedDay: string;
  villages: Village[];
  villageName: string;
  editingVillageId: string | null;
  busy: boolean;
  onEditVillage: (village: Village) => void;
  onDeleteVillage: (village: Village) => void;
  onOpenVillage: (village: Village) => void;
  onBack: () => void;
  onAddVillage: () => void;
};

export function VillagesScreen({
  selectedDay,
  villages,
  onEditVillage,
  onDeleteVillage,
  onOpenVillage,
  onBack,
  onAddVillage,
}: VillagesScreenProps) {
  return (
    <View style={[styles.card, styles.shell]}>
      <View style={styles.headerRow}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <View style={styles.headerTextWrap}>
          <Text style={styles.title}>{selectedDay} villages</Text>
          <Text style={styles.subtitle}>Manage villages scheduled for this day.</Text>
        </View>
        <Pressable onPress={onAddVillage} style={styles.addIconButton}>
          <Text style={styles.addIconText}>+</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Village list</Text>
        <View style={styles.villageList}>
          {villages.length === 0 ? <Text style={styles.emptyText}>No villages scheduled for {selectedDay} yet.</Text> : null}
          {villages.map((village) => (
            <View key={village.id} style={styles.villageCard}>
              <Pressable onPress={() => onOpenVillage(village)} style={styles.villageMain}>
                <Text style={styles.villageName}>{village.name}</Text>
                <Text style={styles.villageMeta}>{village.customer_count} customers</Text>
              </Pressable>
              <View style={styles.inlineActions}>
                <Pressable onPress={() => onEditVillage(village)} style={styles.inlineButton}>
                  <Text style={styles.inlineButtonText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => onDeleteVillage(village)} style={styles.inlineButton}>
                  <Text style={styles.inlineButtonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </View>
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
  shell: {
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTextWrap: { flex: 1 },
  backButton: { backgroundColor: '#E9DFD3', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  backButtonText: { color: '#332C28', fontWeight: '700' },
  addIconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E2A24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIconText: { color: '#FFF8EF', fontSize: 24, lineHeight: 24, fontWeight: '700' },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700', color: '#1F1A17' },
  subtitle: { fontSize: 14, color: '#625B53', marginTop: 4 },
  section: { gap: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#241A15' },
  villageList: { gap: 10 },
  villageCard: { borderWidth: 1, borderColor: '#E7DDCF', borderRadius: 20, padding: 16, backgroundColor: '#FFFCF7', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  villageMain: { flex: 1 },
  villageName: { fontSize: 17, fontWeight: '700', color: '#241A15' },
  villageMeta: { fontSize: 13, color: '#6B635C', marginTop: 4 },
  inlineActions: { flexDirection: 'row', gap: 8 },
  inlineButton: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 12, backgroundColor: '#E9DFD3' },
  inlineButtonText: { fontSize: 13, fontWeight: '700', color: '#332C28' },
  emptyText: { fontSize: 14, color: '#6B635C' },
});