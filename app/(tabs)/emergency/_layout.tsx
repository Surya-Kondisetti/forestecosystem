import { Stack } from 'expo-router';
import { Colors } from '@/constants/colors';

export default function EmergencyLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.danger,
        },
        headerTintColor: Colors.white,
        headerTitleStyle: {
          fontWeight: '700' as const,
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Emergency Contacts',
        }} 
      />
    </Stack>
  );
}
