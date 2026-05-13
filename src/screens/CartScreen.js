import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import { obtenerCarrito, guardarCarrito } from '../Utils/CartStorage';

export default function CartScreen() {
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    cargarCarrito();
  }, []);

  const cargarCarrito = async () => {
    const datos = await obtenerCarrito();
    setCarrito(datos);
  };

  const eliminarProducto = async (index) => {

    const nuevoCarrito = carrito.filter((item, i) => i !== index);
  
    setCarrito(nuevoCarrito);
  
    await guardarCarrito(nuevoCarrito);
 
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Mi Carrito
      </Text>

      <FlatList
        data={carrito}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              padding: 15,
              borderWidth: 1,
              marginBottom: 10,
              borderRadius: 10
            }}
          >
            <Text>{item.nombre}</Text>
            <Text>${item.precio}</Text>
            <TouchableOpacity
              onPress={() => eliminarProducto(index)}
              style={{
                backgroundColor: 'red',
                padding: 10,
                marginTop: 10,
                borderRadius: 10
              }}
            >
              <Text style={{ color: '#fff' }}>
                Eliminar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
