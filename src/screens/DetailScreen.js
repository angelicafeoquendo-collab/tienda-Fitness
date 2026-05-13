import { View, Text, Button } from 'react-native';
import { guardarCarrito, obtenerCarrito } from '../Utils/CartStorage';

export default function DetailScreen({ route }) {
  const { producto } = route.params;

  const agregarAlCarrito = async () => {
    const carritoActual = await obtenerCarrito();
  
    carritoActual.push(producto);
  
    await guardarCarrito(carritoActual);
  
    alert('Producto agregado al carrito ');
 
  };

  return (
    <View>
      <Text>{producto.nombre}</Text>
      <Text>${producto.precio}</Text>

      <Button title="Agregar al carrito" onPress={agregarAlCarrito} />
    </View>
  );
}
