/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from './screens/Home'
import Product from './screens/Product';
export type RootStackParamsList = {
  Home: undefined,
  Product: {product: Product}
}

const Stack = createNativeStackNavigator<RootStackParamsList>()

function App(){
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider >
      <SafeAreaView style={{ flex: 1,borderWidth: 4, borderTopColor: 'red' , borderLeftColor: "red", borderRightColor:"red", borderBottomColor: "red"}} >
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Home'>
          <Stack.Screen 
          name='Home'
          component={Home}
          options={{
            
          }}
          />
          <Stack.Screen 
          name='Product'
          component={Product}
          options={{
            
          }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
