import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { MapPin, Calendar, Info, Pizza, Activity } from 'lucide-react-native';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { mockAnimals } from '@/mocks/data';
import { Colors } from '@/constants/colors';
import React from "react";

const STATUS_COLORS = {
  Safe: Colors.secondary,
  Endangered: Colors.warning,
  Injured: Colors.danger,
};

interface InfoSectionProps {
  icon: React.ReactNode;
  title: string;
  content: string;
}

function InfoSection({ icon, title, content }: InfoSectionProps) {
  return (
    <View style={styles.infoSection}>
      <View style={styles.infoHeader}>
        <View style={styles.infoIcon}><Text>{icon}</Text></View>
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      <Text style={styles.infoContent}>{content}</Text>
    </View>
  );
}

export default function AnimalDetailScreen() {
  const { id } = useLocalSearchParams();

  const animal = mockAnimals.find(a => a.id === id);

  if (!animal) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Animal not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image 
        source={{ uri: animal.imageUrl }} 
        style={styles.headerImage}
        contentFit="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={styles.name}>{animal.name}</Text>
            <Text style={styles.species}>{animal.species}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[animal.status] }]}>
            <Text style={styles.statusText}>{animal.status}</Text>
          </View>
        </View>

        <View style={styles.quickInfo}>
          <View style={styles.quickInfoItem}>
            <Calendar size={20} color={Colors.nature.darkGreen} />
            <Text style={styles.quickInfoText}>Age: {animal.age} years</Text>
          </View>
          <View style={styles.quickInfoItem}>
            <MapPin size={20} color={Colors.nature.darkGreen} />
            <Text style={styles.quickInfoText}>{animal.location.area}</Text>
          </View>
        </View>

        <View style={styles.lastSeenCard}>
          <Activity size={20} color={Colors.warning} />
          <Text style={styles.lastSeenText}>Last seen: {animal.lastSeen}</Text>
        </View>

        <InfoSection
          icon={<Info size={22} color={Colors.nature.mediumGreen} />}
          title="Description"
          content={animal.description}
        />

        <InfoSection
          icon={<Activity size={22} color={Colors.accent} />}
          title="Behavior"
          content={animal.behavior}
        />

        <InfoSection
          icon={<Pizza size={22} color={Colors.warning} />}
          title="Food Pattern"
          content={animal.foodPattern}
        />

        <View style={styles.locationSection}>
          <View style={styles.locationHeader}>
            <MapPin size={22} color={Colors.danger} />
            <Text style={styles.locationTitle}>Last Known Location</Text>
          </View>
          <View style={styles.locationCard}>
            <View style={styles.locationRow}>
              <Text style={styles.locationLabel}>Area:</Text>
              <Text style={styles.locationValue}>{animal.location.area}</Text>
            </View>
            <View style={styles.locationRow}>
              <Text style={styles.locationLabel}>Coordinates:</Text>
              <Text style={styles.locationValue}>
                {animal.location.latitude.toFixed(4)}, {animal.location.longitude.toFixed(4)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  headerImage: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.gray[200],
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 32,
    fontWeight: '800' as const,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  species: {
    fontSize: 20,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: 12,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  quickInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 12,
  },
  quickInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.05)',
      } as never,
    }),
  },
  quickInfoText: {
    fontSize: 14,
    color: Colors.gray[700],
    fontWeight: '600' as const,
  },
  lastSeenCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '15',
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
    gap: 10,
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
  },
  lastSeenText: {
    fontSize: 15,
    color: Colors.warning,
    fontWeight: '600' as const,
  },
  infoSection: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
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
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.gray[900],
  },
  infoContent: {
    fontSize: 15,
    color: Colors.gray[700],
    lineHeight: 22,
  },
  locationSection: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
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
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  locationTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.gray[900],
  },
  locationCard: {
    backgroundColor: Colors.gray[50],
    borderRadius: 12,
    padding: 14,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  locationLabel: {
    fontSize: 14,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  locationValue: {
    fontSize: 14,
    color: Colors.gray[900],
    fontWeight: '700' as const,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
});
