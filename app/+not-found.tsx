import { Link, Stack } from 'expo-router';
import { TreeDeciduous } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Page Not Found' }} />
      <View style={styles.container}>
        <TreeDeciduous size={64} color={Colors.gray[300]} />
        <Text style={styles.title}>Lost in the Forest</Text>
        <Text style={styles.subtitle}>This page does not exist</Text>

        <Link href="/(tabs)/(home)" style={styles.link}>
          <Text style={styles.linkText}>Return to Dashboard</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: Colors.gray[50],
  },
  title: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: Colors.gray[900],
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray[600],
    marginTop: 8,
  },
  link: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.nature.darkGreen,
    borderRadius: 12,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
  },
});
