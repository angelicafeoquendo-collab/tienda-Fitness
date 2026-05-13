import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FitStore - Tienda Fitness</Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Productos')}
      >
        <Text style={styles.texto}>Ver productos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Carrito')}
      >
        <Text style={styles.texto}>Ver carrito</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Agregar')}
      >
        <Text style={styles.texto}>Agregar producto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A1931'
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
    color: '#fff',
    fontWeight: 'bold'
  },
  boton: {
    backgroundColor: '#185ADB',
    padding: 15,
    borderRadius: 10,
    marginTop: 12,
    minWidth: 180
  },
  texto: {
    color: '#fff',
    textAlign: 'center'
  }
});
