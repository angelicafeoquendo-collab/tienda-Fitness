import { View, FlatList } from 'react-native';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductsScreen({ navigation }) {
  return (
    <View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            producto={item}
            onPress={() => navigation.navigate('Detalle', { producto: item })}
          />
        )}
      />
    </View>
  );
}