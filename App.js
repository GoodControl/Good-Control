// school-fee-frontend/App.js
// werereerererwrewr
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import InvoiceScreen from './src/screens/InvoiceScreen';
import PaymentScreen from './src/screens/PaymentScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Invoices">
        <Stack.Screen 
          name="Invoices" 
          component={InvoiceScreen} 
          options={{ title: 'School Fees Portal' }}
        />
        <Stack.Screen 
          name="Payment" 
          component={PaymentScreen} 
          options={{ title: 'Make Fee Payment' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}// school-fee-frontend/App.js

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Invoices">
        <Stack.Screen 
          name="Invoices" 
          component={InvoiceScreen} 
          options={{ title: 'School Fees Portal' }}
        />
        <Stack.Screen 
          name="Payment" 
          component={PaymentScreen} 
          options={{ title: 'Make Fee Payment' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}