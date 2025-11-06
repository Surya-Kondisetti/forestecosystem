import { LinearGradient } from 'expo-linear-gradient';
import { Phone, PhoneCall, AlertCircle, Shield } from 'lucide-react-native';
import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
  Alert,
  Linking,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockEmergencyContacts } from '@/mocks/data';
import { Colors } from '@/constants/colors';

const CONTACT_TYPE_COLORS = {
  office: Colors.nature.mediumGreen,
  rescue: Colors.warning,
  police: Colors.danger,
};

const CONTACT_TYPE_ICONS = {
  office: Phone,
  rescue: AlertCircle,
  police: Shield,
};

interface ContactCardProps {
  name: string;
  phone: string;
  type: 'office' | 'rescue' | 'police';
  onPress: () => void;
}

function ContactCard({ name, phone, type, onPress }: ContactCardProps) {
  const color = CONTACT_TYPE_COLORS[type];
  const IconComponent = CONTACT_TYPE_ICONS[type];

  return (
    <TouchableOpacity 
      style={styles.contactCard} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.contactIcon, { backgroundColor: color }]}>
        <IconComponent size={24} color={Colors.white} />
      </View>
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{name}</Text>
        <Text style={styles.contactPhone}>{phone}</Text>
      </View>
      <View style={[styles.callButton, { backgroundColor: color }]}>
        <PhoneCall size={20} color={Colors.white} />
      </View>
    </TouchableOpacity>
  );
}

export default function EmergencyScreen() {
  const insets = useSafeAreaInsets();
  const [sosPressed, setSosPressed] = useState<boolean>(false);
  const sosScale = useState(new Animated.Value(1))[0];

  const handleCall = async (name: string, phone: string) => {
    try {
      const phoneUrl = `tel:${phone}`;
      const canOpen = await Linking.canOpenURL(phoneUrl);
      
      if (canOpen) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert(
          'Call',
          `Calling ${name} at ${phone}\n\nThis is a demo - actual call would be placed here.`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Call error:', error);
      Alert.alert('Error', 'Unable to place call. Please try again.', [{ text: 'OK' }]);
    }
  };

  const handleSOS = () => {
    setSosPressed(true);
    
    Animated.sequence([
      Animated.spring(sosScale, {
        toValue: 0.9,
        useNativeDriver: true,
      }),
      Animated.spring(sosScale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();

    Alert.alert(
      '🚨 SOS ALERT SENT',
      'Emergency alert has been sent to all control centers with your current location.\n\nHelp is on the way!\n\nThis is a demo feature.',
      [
        {
          text: 'OK',
          onPress: () => setSosPressed(false),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <LinearGradient
          colors={[Colors.danger, '#FF6B6B']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerIcon}>
            <PhoneCall size={32} color={Colors.white} />
          </View>
          <Text style={styles.headerTitle}>Emergency Contacts</Text>
          <Text style={styles.headerSubtitle}>
            Quick access to emergency services and control centers
          </Text>
        </LinearGradient>
      </View>

      <FlatList
        data={mockEmergencyContacts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ContactCard
            name={item.name}
            phone={item.phone}
            type={item.type}
            onPress={() => handleCall(item.name, item.phone)}
          />
        )}
        ListHeaderComponent={
          <View style={styles.warningBox}>
            <AlertCircle size={20} color={Colors.danger} />
            <Text style={styles.warningText}>
              Only use emergency contacts for genuine emergencies. Misuse may result in penalties.
            </Text>
          </View>
        }
      />

      <Animated.View 
        style={[
          styles.sosContainer,
          { 
            paddingBottom: insets.bottom + 16,
            transform: [{ scale: sosScale }],
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.sosButton,
            sosPressed && styles.sosButtonPressed,
          ]}
          onPress={handleSOS}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#FF4444', '#CC0000']}
            style={styles.sosGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <AlertCircle size={32} color={Colors.white} />
            <Text style={styles.sosText}>SOS</Text>
            <Text style={styles.sosSubtext}>Emergency Alert</Text>
          </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.sosHint}>Press to send emergency alert</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  header: {
    overflow: 'hidden',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerGradient: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      } as never,
    }),
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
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
    opacity: 0.95,
    lineHeight: 22,
  },
  listContent: {
    padding: 16,
    paddingBottom: 180,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.danger + '15',
    borderLeftWidth: 4,
    borderLeftColor: Colors.danger,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    gap: 12,
    alignItems: 'flex-start',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: Colors.gray[700],
    lineHeight: 20,
    fontWeight: '500' as const,
  },
  contactCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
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
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: Colors.gray[600],
    fontWeight: '600' as const,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosContainer: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
      web: {
        boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.1)',
      } as never,
    }),
  },
  sosButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.danger,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
      web: {
        boxShadow: '0 8px 24px rgba(255, 68, 68, 0.4)',
      } as never,
    }),
  },
  sosButtonPressed: {
    opacity: 0.9,
  },
  sosGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosText: {
    fontSize: 28,
    fontWeight: '800' as const,
    color: Colors.white,
    marginTop: 8,
    letterSpacing: 2,
  },
  sosSubtext: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: Colors.white,
    marginTop: 2,
    opacity: 0.9,
  },
  sosHint: {
    fontSize: 13,
    color: Colors.gray[600],
    marginTop: 12,
    fontWeight: '500' as const,
  },
});
