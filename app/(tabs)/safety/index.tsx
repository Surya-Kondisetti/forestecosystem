import { 
  ShieldAlert, 
  UserCheck, 
  Shield, 
  AlertTriangle, 
  Info, 
  PhoneCall, 
  AlertCircle, 
  Moon,
} from 'lucide-react-native';
import { View, Text, StyleSheet, FlatList, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockSafetyMeasures } from '@/mocks/data';
import { Colors } from '@/constants/colors';

const ICON_MAP = {
  'shield-alert': ShieldAlert,
  'user-check': UserCheck,
  'shield': Shield,
  'alert-triangle': AlertTriangle,
  'info': Info,
  'phone-call': PhoneCall,
  'alert-circle': AlertCircle,
  'moon': Moon,
};

const CATEGORY_COLORS = {
  general: Colors.nature.mediumGreen,
  ranger: Colors.accent,
  encounter: Colors.warning,
  emergency: Colors.danger,
};

const CATEGORY_LABELS = {
  general: 'General Safety',
  ranger: 'For Rangers',
  encounter: 'Animal Encounters',
  emergency: 'Emergency',
};

interface SafetyCardProps {
  title: string;
  description: string;
  iconName: string;
  category: 'general' | 'ranger' | 'encounter' | 'emergency';
}

function SafetyCard({ title, description, iconName, category }: SafetyCardProps) {
  const IconComponent = ICON_MAP[iconName as keyof typeof ICON_MAP] || Shield;
  const color = CATEGORY_COLORS[category];

  return (
    <View style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <IconComponent size={28} color={color} />
      </View>
      <View style={styles.cardContent}>
        <View style={[styles.categoryBadge, { backgroundColor: color }]}>
          <Text style={styles.categoryText}>{CATEGORY_LABELS[category]}</Text>
        </View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </View>
  );
}

export default function SafetyScreen() {
  const insets = useSafeAreaInsets();

  const groupedData = mockSafetyMeasures.reduce((acc, measure) => {
    if (!acc[measure.category]) {
      acc[measure.category] = [];
    }
    acc[measure.category].push(measure);
    return acc;
  }, {} as Record<string, typeof mockSafetyMeasures>);

  const sections = Object.entries(groupedData).map(([category, measures]) => ({
    category: category as 'general' | 'ranger' | 'encounter' | 'emergency',
    data: measures,
  }));

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerIcon}>
          <Shield size={32} color={Colors.white} />
        </View>
        <Text style={styles.headerTitle}>Safety First</Text>
        <Text style={styles.headerSubtitle}>
          Essential guidelines for wildlife protection and personal safety
        </Text>
      </View>

      <FlatList
        data={mockSafetyMeasures}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SafetyCard
            title={item.title}
            description={item.description}
            iconName={item.icon}
            category={item.category}
          />
        )}
        ListHeaderComponent={
          <View style={styles.alertBox}>
            <AlertCircle size={24} color={Colors.danger} />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Important Notice</Text>
              <Text style={styles.alertText}>
                Always follow safety protocols. In case of emergency, contact control room immediately.
              </Text>
            </View>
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
  header: {
    backgroundColor: Colors.nature.darkGreen,
    paddingHorizontal: 24,
    paddingBottom: 24,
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
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.white,
    opacity: 0.9,
    lineHeight: 22,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  alertBox: {
    flexDirection: 'row',
    backgroundColor: Colors.danger + '15',
    borderLeftWidth: 4,
    borderLeftColor: Colors.danger,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    gap: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.danger,
    marginBottom: 4,
  },
  alertText: {
    fontSize: 14,
    color: Colors.gray[700],
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700' as const,
    color: Colors.white,
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.gray[900],
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
  },
});
