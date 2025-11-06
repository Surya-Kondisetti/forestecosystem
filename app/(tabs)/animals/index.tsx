import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Search, Filter } from 'lucide-react-native';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockAnimals } from '@/mocks/data';
import { Colors } from '@/constants/colors';
import { Animal, AnimalSpecies } from '@/types';

const STATUS_COLORS = {
  Safe: Colors.secondary,
  Endangered: Colors.warning,
  Injured: Colors.danger,
};

interface AnimalCardProps {
  animal: Animal;
  onPress: () => void;
}

function AnimalCard({ animal, onPress }: AnimalCardProps) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image 
        source={{ uri: animal.imageUrl }} 
        style={styles.cardImage}
        contentFit="cover"
      />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{animal.name}</Text>
          <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[animal.status] }]}>
            <Text style={styles.statusText}>{animal.status}</Text>
          </View>
        </View>
        <Text style={styles.cardSpecies}>{animal.species}</Text>
        <View style={styles.cardDetails}>
          <Text style={styles.cardDetailText}>Age: {animal.age} years</Text>
          <Text style={styles.cardDetailText}>• {animal.location.area}</Text>
        </View>
        <Text style={styles.cardLastSeen}>Last seen: {animal.lastSeen}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function AnimalsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSpecies, setSelectedSpecies] = useState<AnimalSpecies | null>(null);

  const species: AnimalSpecies[] = ['Tiger', 'Elephant', 'Deer', 'Leopard', 'Bear'];

  const filteredAnimals = mockAnimals.filter(animal => {
    const matchesSearch = animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          animal.species.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecies = !selectedSpecies || animal.species === selectedSpecies;
    return matchesSearch && matchesSpecies;
  });

  return (
    <View style={styles.container}>
      <View style={[styles.searchSection, { paddingTop: insets.top + 16 }]}>
        <View style={styles.searchContainer}>
          <Search size={20} color={Colors.gray[400]} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search animals..."
            placeholderTextColor={Colors.gray[400]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <FlatList
          horizontal
          data={species}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterList}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedSpecies === item && styles.filterChipActive,
              ]}
              onPress={() => setSelectedSpecies(selectedSpecies === item ? null : item)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedSpecies === item && styles.filterChipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredAnimals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <AnimalCard
            animal={item}
            onPress={() => router.push(`/(tabs)/animals/${item.id}` as never)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Filter size={48} color={Colors.gray[300]} />
            <Text style={styles.emptyText}>No animals found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  searchSection: {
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.gray[900],
  },
  filterList: {
    paddingVertical: 4,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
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
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      } as never,
    }),
  },
  cardImage: {
    width: '100%',
    height: 200,
    backgroundColor: Colors.gray[200],
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800' as const,
    color: Colors.gray[900],
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  cardSpecies: {
    fontSize: 16,
    color: Colors.gray[600],
    marginBottom: 8,
    fontWeight: '600' as const,
  },
  cardDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  cardDetailText: {
    fontSize: 14,
    color: Colors.gray[500],
    marginRight: 8,
  },
  cardLastSeen: {
    fontSize: 13,
    color: Colors.warning,
    fontWeight: '500' as const,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.gray[700],
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.gray[500],
    marginTop: 8,
  },
});
