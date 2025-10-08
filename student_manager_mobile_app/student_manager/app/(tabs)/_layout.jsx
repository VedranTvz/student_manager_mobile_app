import { Tabs } from 'expo-router';
import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import { SubjectProvider } from '../../utils/SubjectContext';
import { CalendarProvider } from '../../utils/CalendarContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();


  
  return (
    <SubjectProvider>
      <CalendarProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: 'blue',
          tabBarInactiveTintColor: 'grey',
          tabBarLabelPosition: 'below-icon',
          tabBarStyle: {
            backgroundColor: 'white',
            borderRadius: 40,
            borderWidth: 1.2,
            borderColor: 'blue',
            borderTopWidth: 1,
            marginHorizontal: 10,
            marginBottom: insets.bottom, 
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 5
          },
          tabBarLabelStyle: {
            fontSize: 12,
            textAlign: 'center',
            marginTop: 5, 
          },
           tabBarIconStyle: {
            marginTop: 15, 
    },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarLabel: 'Exams',
            tabBarIcon: ({ color }) => (
              <FontAwesome5 name="clipboard-list" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="scheduler"
          options={{
            tabBarLabel: 'Schedule',
            tabBarIcon: ({ color }) => (
              <FontAwesome name="calendar" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            tabBarLabel: 'Learning',
            tabBarIcon: ({ color }) => (
              <FontAwesome name="book" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
      </CalendarProvider>
    </SubjectProvider>
  );
}
