import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { MapPin, Info } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockAnimals } from '@/mocks/data';
import { Colors } from '@/constants/colors';
import { AnimalSpecies } from '@/types';



const SPECIES_COLORS = {
  Tiger: '#FF6B35',
  Elephant: '#4ECDC4',
  Deer: '#95E1D3',
  Leopard: '#F38181',
  Bear: '#AA96DA',
};

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const [selectedSpecies, setSelectedSpecies] = useState<AnimalSpecies | null>(null);
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);

  const species: AnimalSpecies[] = ['Tiger', 'Elephant', 'Deer', 'Leopard', 'Bear'];

  const filteredAnimals = selectedSpecies
    ? mockAnimals.filter(a => a.species === selectedSpecies)
    : mockAnimals;

  const selectedAnimalData = filteredAnimals.find(a => a.id === selectedAnimal);

  return (
    <View style={styles.container}>
      <View style={[styles.filterSection, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.filterTitle}>Filter by Species</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          <TouchableOpacity
            style={[
              styles.filterChip,
              !selectedSpecies && styles.filterChipActive,
            ]}
            onPress={() => setSelectedSpecies(null)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterChipText,
                !selectedSpecies && styles.filterChipTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          {species.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.filterChip,
                selectedSpecies === s && styles.filterChipActive,
                { borderColor: SPECIES_COLORS[s] },
              ]}
              onPress={() => setSelectedSpecies(s)}
              activeOpacity={0.7}
            >
              <View 
                style={[
                  styles.speciesIndicator,
                  { backgroundColor: SPECIES_COLORS[s] },
                ]} 
              />
              <Text
                style={[
                  styles.filterChipText,
                  selectedSpecies === s && styles.filterChipTextActive,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.mapContainer}>
        <View style={styles.mockMap}>
          <View style={styles.mapGrid}>
            {[...Array(8)].map((_, i) => (
              <View key={i} style={styles.gridLine} />
            ))}
            {[...Array(6)].map((_, i) => (
              <View key={i} style={[styles.gridLine, styles.gridLineHorizontal]} />
            ))}
          </View>

          {filteredAnimals.map((animal, index) => {
            const left = ((animal.location.longitude - 78.94) * 10000) % 80;
            const top = ((animal.location.latitude - 20.58) * 10000) % 80;

            return (
              <TouchableOpacity
                key={animal.id}
                style={[
                  styles.marker,
                  {
                    left: `${Math.max(10, Math.min(85, left))}%`,
                    top: `${Math.max(10, Math.min(85, top))}%`,
                    backgroundColor: SPECIES_COLORS[animal.species],
                  },
                  selectedAnimal === animal.id && styles.markerSelected,
                ]}
                onPress={() => setSelectedAnimal(animal.id)}
                activeOpacity={0.8}
              >
                <MapPin size={16} color={Colors.white} />
              </TouchableOpacity>
            );
          })}

          <View style={styles.mapLegend}>
            <Text style={styles.legendText}>🧭 Mock Forest Map</Text>
          </View>
        </View>

        {selectedAnimalData && (
          <View style={styles.infoCard}>
            <View style={styles.infoHeader}>
              <View 
                style={[
                  styles.infoSpeciesIndicator,
                  { backgroundColor: SPECIES_COLORS[selectedAnimalData.species] },
                ]}
              >
                <MapPin size={20} color={Colors.white} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoName}>{selectedAnimalData.name}</Text>
                <Text style={styles.infoSpecies}>{selectedAnimalData.species}</Text>
              </View>
              <TouchableOpacity 
                onPress={() => setSelectedAnimal(null)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoDetails}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Location:</Text>
                <Text style={styles.infoValue}>{selectedAnimalData.location.area}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Status:</Text>
                <Text style={[styles.infoValue, { fontWeight: '700' as const }]}>
                  {selectedAnimalData.status}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Last Seen:</Text>
                <Text style={styles.infoValue}>{selectedAnimalData.lastSeen}</Text>
              </View>
            </View>
          </View>
        )}

        {!selectedAnimal && (
          <View style={styles.infoHint}>
            <Info size={16} color={Colors.gray[500]} />
            <Text style={styles.infoHintText}>Tap a marker to view animal details</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  filterSection: {
    backgroundColor: Colors.nature.darkGreen,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      } as never,
    }),
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 8,
    opacity: 0.9,
  },
  filterList: {
    paddingVertical: 4,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    gap: 6,
  },
  filterChipActive: {
    backgroundColor: Colors.white,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  filterChipTextActive: {
    color: Colors.nature.darkGreen,
  },
  speciesIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  mapContainer: {
    flex: 1,
    padding: 16,
  },
  mockMap: {
    flex: 1,
    backgroundColor: Colors.nature.leafGreen + '20',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative' as const,
    borderWidth: 2,
    borderColor: Colors.nature.mediumGreen + '40',
  },
  mapGrid: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute' as const,
    width: 1,
    height: '100%',
    backgroundColor: Colors.nature.mediumGreen + '15',
    left: '0%',
  },
  gridLineHorizontal: {
    width: '100%',
    height: 1,
    top: '0%',
  },
  marker: {
    position: 'absolute' as const,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
      } as never,
    }),
  },
  markerSelected: {
    transform: [{ scale: 1.2 }],
    zIndex: 100,
  },
  mapLegend: {
    position: 'absolute' as const,
    top: 16,
    left: 16,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)',
      } as never,
    }),
  },
  legendText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.gray[700],
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.12)',
      } as never,
    }),
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoSpeciesIndicator: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoName: {
    fontSize: 18,
    fontWeight: '800' as const,
    color: Colors.gray[900],
  },
  infoSpecies: {
    fontSize: 14,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  infoDivider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginVertical: 12,
  },
  infoDetails: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  infoValue: {
    fontSize: 14,
    color: Colors.gray[900],
    fontWeight: '500' as const,
  },
  infoHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginTop: 16,
    gap: 8,
  },
  infoHintText: {
    fontSize: 13,
    color: Colors.gray[600],
    fontWeight: '500' as const,
  },
});
