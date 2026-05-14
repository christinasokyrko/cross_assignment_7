import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  LayoutAnimation,
  Platform,
  UIManager,
  TouchableOpacity,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

import {SCREENS} from '../navigation/screens';
import {RootState} from '../store/store';
import {removeItem, updateQuantity} from '../store/cartSlice';
import {useTheme} from '../context/ThemeContext';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const CartScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {colors} = useTheme();

  const cart = useSelector((state: RootState) => state.cart);
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);

  const subtotal = cart.reduce((sum, item) => {
    const price = Number(item.price.replace('$', ''));
    return sum + price * item.quantity;
  }, 0);

  const delivery = cart.length > 0 ? 5.99 : 0;
  const total = subtotal + delivery;

  const toggleDetails = (id: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedItemId(currentId => (currentId === id ? null : id));
  };

  return (
    <View style={[styles.screen, {backgroundColor: colors.background}]}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, {color: colors.secondaryText}]}>CART</Text>

        {cart.length === 0 ? (
          <Text style={[styles.emptyText, {color: colors.secondaryText}]}>
            Your cart is empty.
          </Text>
        ) : (
          <>
            {cart.map(item => {
              const isExpanded = expandedItemId === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.9}
                  onPress={() => toggleDetails(item.id)}>
                  <View style={styles.cartItem}>
                    {item.imageUrl ? (
                      <Image source={{uri: item.imageUrl}} style={styles.image} />
                    ) : (
                      <View style={[styles.image, {backgroundColor: colors.card}]} />
                    )}

                    <View style={styles.info}>
                      <Text style={[styles.name, {color: colors.text}]}>
                        {item.title}
                      </Text>

                      <Text style={[styles.price, {color: colors.secondaryText}]}>
                        {item.price}
                      </Text>

                      <View style={styles.quantityRow}>
                        <Text
                          style={[
                            styles.qtyButton,
                            {
                              color: colors.text,
                              borderColor: colors.card,
                            },
                          ]}
                          onPress={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                quantity: Math.max(1, item.quantity - 1),
                              }),
                            )
                          }>
                          -
                        </Text>

                        <Text style={[styles.qty, {color: colors.text}]}>
                          {item.quantity}
                        </Text>

                        <Text
                          style={[
                            styles.qtyButton,
                            {
                              color: colors.text,
                              borderColor: colors.card,
                            },
                          ]}
                          onPress={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                quantity: item.quantity + 1,
                              }),
                            )
                          }>
                          +
                        </Text>
                      </View>

                      {isExpanded && (
                        <View
                          style={[
                            styles.detailsBox,
                            {backgroundColor: colors.card},
                          ]}>
                          <Text
                            style={[
                              styles.detailsText,
                              {color: colors.secondaryText},
                            ]}>
                            This cart item is managed by Redux. Tap the item to
                            collapse this animated section.
                          </Text>
                        </View>
                      )}
                    </View>

                    <Text
                      style={[styles.remove, {color: colors.secondaryText}]}
                      onPress={() => dispatch(removeItem(item.id))}>
                      ×
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <View style={[styles.summary, {borderTopColor: colors.card}]}>
              <View style={styles.row}>
                <Text style={[styles.summaryText, {color: colors.secondaryText}]}>
                  Subtotal
                </Text>
                <Text style={[styles.summaryText, {color: colors.secondaryText}]}>
                  ${subtotal.toFixed(2)}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={[styles.summaryText, {color: colors.secondaryText}]}>
                  Delivery
                </Text>
                <Text style={[styles.summaryText, {color: colors.secondaryText}]}>
                  ${delivery.toFixed(2)}
                </Text>
              </View>

              <View style={[styles.divider, {backgroundColor: colors.card}]} />

              <View style={styles.row}>
                <Text style={[styles.total, {color: colors.text}]}>Total</Text>
                <Text style={[styles.total, {color: colors.text}]}>
                  ${total.toFixed(2)}
                </Text>
              </View>
            </View>

            <CustomButton
              title="Proceed to checkout"
              onPress={() => navigation.navigate(SCREENS.CHECKOUT)}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  title: {
    textAlign: 'center',
    fontSize: 24,
    marginVertical: 28,
    fontFamily: 'PlusJakartaSans-SemiBold',
    letterSpacing: 1,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  cartItem: {
    flexDirection: 'row',
    marginBottom: 28,
    alignItems: 'flex-start',
  },

  image: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    backgroundColor: '#F2F2F2',
  },

  info: {
    flex: 1,
    marginLeft: 16,
  },

  name: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  price: {
    marginTop: 4,
    fontSize: 15,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    gap: 20,
  },

  qtyButton: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 40,
    fontSize: 18,
  },

  qty: {
    fontSize: 16,
  },

  remove: {
    fontSize: 28,
  },

  detailsBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
  },

  detailsText: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  summary: {
    borderTopWidth: 1,
    paddingTop: 24,
    marginTop: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  summaryText: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  divider: {
    height: 1,
    marginBottom: 18,
  },

  total: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
});

