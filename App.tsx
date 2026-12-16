import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ChecklistProvider } from './src/context/ChecklistContext';
import OnboardingScreen from './src/screens/OnboardingScreen';
import QuestionFlowScreen from './src/screens/QuestionFlowScreen';
import ChecklistResultScreen from './src/screens/ChecklistResultScreen';
import SavedChecklistsScreen from './src/screens/SavedChecklistsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <ChecklistProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Onboarding"
            screenOptions={{
              headerStyle: { backgroundColor: '#FFFFFF' },
              headerTintColor: '#1A1A2E',
              headerTitleStyle: { fontWeight: '700' },
              headerShadowVisible: false,
            }}
          >
            <Stack.Screen
              name="Onboarding"
              component={OnboardingScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="QuestionFlow"
              component={QuestionFlowScreen}
              options={{
                title: 'Тип тестирования',
                headerRight: () => null,
              }}
            />
            <Stack.Screen
              name="ChecklistResult"
              component={ChecklistResultScreen}
              options={{ title: 'Чек-лист' }}
            />
            <Stack.Screen
              name="SavedChecklists"
              component={SavedChecklistsScreen}
              options={{ title: 'Сохранённые' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ChecklistProvider>
    </SafeAreaProvider>
  );
}
