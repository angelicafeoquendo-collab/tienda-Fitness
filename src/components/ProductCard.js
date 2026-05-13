import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ producto, onPress }) {
  return (
    <View style={styles.card}>

      <Text style={styles.nombre}>{producto.nombre}</Text>
      <Text style={styles.precio}>${producto.precio}</Text>

      <TouchableOpacity style={styles.boton} onPress={onPress}>
        <Text style={styles.texto}>Ver detalle</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10
  },
  nombre: {
    fontSize: 18
  },
  precio: {
    color: 'green',
    marginVertical: 5
  },
  boton: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 10
  },
  texto: {
    color: '#fff',
    textAlign: 'center'
  }
});