import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  Alert,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';

import Header from '../components/Header';
import ProductCard from '../components/ProductCard';

import {fetchProducts, Product} from '../api/productsApi';
import {SCREENS} from '../navigation/screens';
import {useTheme} from '../context/ThemeContext';
import {addItem} from '../store/cartSlice';

const ExploreScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {colors} = useTheme();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts()
      .then(result => {
        setProducts(result);
      })
      .catch(() => {
        setError('Failed to load products. Please check your internet connection.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleOpenDetails = useCallback(
    (item: Product) => {
      navigation.navigate(SCREENS.OUTFIT_DETAILS, {
        outfitId: item.id,
        title: item.title,
        price: `$${item.price}`,
        description: item.description,
        imageUrl: item.thumbnail,
      });
    },
    [navigation],
  );

  const handleAddToCart = useCallback(
    (item: Product) => {
      dispatch(
        addItem({
          id: item.id,
          title: item.title,
          price: `$${item.price}`,
          imageUrl: item.thumbnail,
        }),
      );

      Alert.alert('Added to cart', `${item.title} was added to your cart.`);
    },
    [dispatch],
  );

  const renderProduct = useCallback(
    ({item}: {item: Product}) => (
      <ProductCard
        title={item.title}
        price={`$${item.price}`}
        imageUrl={item.thumbnail}
        onPress={() => handleOpenDetails(item)}
        onAddToCart={() => handleAddToCart(item)}
      />
    ),
    [handleOpenDetails, handleAddToCart],
  );

  if (loading) {
    return (
      <View style={[styles.screen, {backgroundColor: colors.background}]}>
        <Header />

        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1F3D2B" />

          <Text style={[styles.message, {color: colors.secondaryText}]}>
            Loading products...
          </Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.screen, {backgroundColor: colors.background}]}>
        <Header />

        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, {backgroundColor: colors.background}]}>
      <Header />

      <Text style={[styles.title, {color: colors.text}]}>Explore</Text>

      <FlatList
        data={products}
        numColumns={2}
        contentContainerStyle={[
          styles.listContent,
          {backgroundColor: colors.background},
        ]}
        columnWrapperStyle={styles.row}
        keyExtractor={item => item.id.toString()}
        renderItem={renderProduct}
      />
    </View>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  title: {
    fontSize: 42,
    fontFamily: 'PlusJakartaSans-SemiBold',
    marginTop: 20,
    marginBottom: 16,
    paddingHorizontal: 20,
  },

  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 24,
  },

  row: {
    justifyContent: 'space-between',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  error: {
    fontSize: 15,
    color: '#B00020',
    textAlign: 'center',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
});


