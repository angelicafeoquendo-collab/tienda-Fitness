import { View, TextInput, Button, Text } from 'react-native';
import { useState } from 'react';

export default function AddProductScreen() {

  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  const guardarProducto = () => {

    if(nombre === '' || precio === '') {
      alert('Completa todos los campos');
      return;
    }

    alert('Producto agregado ');
  };

  return (
    <View style={{ padding: 20 }}>

      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Nuevo Producto
      </Text>

      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
          borderRadius: 10
        }}
      />

      <TextInput
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
          borderRadius: 10
        }}
      />

      <Button
        title="Guardar producto"
        onPress={guardarProducto}
      />

    </View>
  );
}