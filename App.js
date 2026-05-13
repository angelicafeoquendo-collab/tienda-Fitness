import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import DetailScreen from './src/screens/DetailScreen';
import CartScreen from  './src/screens/CartScreen';
import AddProductScreen from './src/screens/AddProductScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Productos" component={ProductsScreen} />
        <Stack.Screen name="Detalle" component={DetailScreen} />
        <Stack.Screen name="Carrito" component={CartScreen} />
        <Stack.Screen name="Agregar" component={AddProductScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
