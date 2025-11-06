import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Shield, Trees, Leaf } from 'lucide-react-native';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.nature.darkGreen, Colors.nature.mediumGreen, Colors.nature.lightTeal]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <View style={styles.iconCircle}>
                <Shield size={48} color={Colors.white} strokeWidth={2} />
              </View>
              <Trees size={32} color={Colors.white} style={styles.decorIcon1} />
              <Leaf size={24} color={Colors.white} style={styles.decorIcon2} />
            </View>

            <Text style={styles.title}>Forest Guard</Text>
            <Text style={styles.subtitle}>Wildlife Protection & Monitoring System</Text>

            <View style={styles.featuresContainer}>
              <Text style={styles.featureText}>🐯 Real-time Animal Tracking</Text>
              <Text style={styles.featureText}>🗺️ Interactive Location Maps</Text>
              <Text style={styles.featureText}>🚨 Emergency Response</Text>
              <Text style={styles.featureText}>📚 Safety Resources</Text>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => router.push('/login' as never)}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryButtonText}>Sign In</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => router.push('/register' as never)}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>Create Account</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footerText}>
              Protecting Wildlife, Preserving Nature
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    position: 'relative' as const,
    width: 120,
    height: 120,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  decorIcon1: {
    position: 'absolute' as const,
    top: 0,
    right: 0,
    opacity: 0.8,
  },
  decorIcon2: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    opacity: 0.8,
  },
  title: {
    fontSize: 42,
    fontWeight: '800' as const,
    color: Colors.white,
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.white,
    marginBottom: 48,
    textAlign: 'center',
    opacity: 0.95,
    fontWeight: '500' as const,
  },
  featuresContainer: {
    marginBottom: 48,
    alignItems: 'center',
  },
  featureText: {
    fontSize: 15,
    color: Colors.white,
    marginVertical: 6,
    fontWeight: '500' as const,
    opacity: 0.9,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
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
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.nature.darkGreen,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  footerText: {
    marginTop: 32,
    fontSize: 13,
    color: Colors.white,
    opacity: 0.8,
    fontStyle: 'italic' as const,
  },
});
