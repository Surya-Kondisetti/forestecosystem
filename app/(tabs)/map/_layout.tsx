import { Stack } from 'expo-router';
import { Colors } from '@/constants/colors';

export default function MapLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.nature.darkGreen,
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
          title: 'Animal Locations',
        }} 
      />
    </Stack>
  );
}
