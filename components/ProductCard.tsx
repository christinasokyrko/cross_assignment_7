import React, {memo, useMemo, useState} from 'react';
import {
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ImageSourcePropType,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import HeartIcon from '../assets/icons/mdi-light_heart.svg';
import {useTheme} from '../context/ThemeContext';

type Props = {
  title: string;
  price: string;
  image?: ImageSourcePropType;
  imageUrl?: string;
  onPress?: () => void;
  onAddToCart?: () => void;
};

const {width} = Dimensions.get('window');
const cardWidth = width / 2 - 30;

const ProductCard = ({
  title,
  price,
  image,
  imageUrl,
  onPress,
  onAddToCart,
}: Props) => {
  const [liked, setLiked] = useState(false);
  const {colors} = useTheme();

  const imageSource = useMemo(() => {
    return imageUrl ? {uri: imageUrl} : image;
  }, [imageUrl, image]);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <LinearGradient
        colors={['#E8EEEA', '#F7F4ED', '#DADADA']}
        locations={[0, 0.5, 1]}
        style={styles.imageContainer}>
        {imageSource && (
          <Image source={imageSource} style={styles.image} resizeMode="contain" />
        )}

        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => setLiked(!liked)}
          activeOpacity={0.7}>
          <HeartIcon
            width={22}
            height={22}
            stroke={liked ? '#1F3D2B' : '#6F6F6F'}
            fill={liked ? '#1F3D2B' : 'none'}
          />
        </TouchableOpacity>
      </LinearGradient>

      <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
      <Text style={[styles.price, {color: colors.secondaryText}]}>{price}</Text>

      {onAddToCart && (
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.8}
          onPress={event => {
            event.stopPropagation();
            onAddToCart();
          }}>
          <Text style={styles.addButtonText}>Add to cart</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default memo(ProductCard);

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    margin: 10,
  },

  imageContainer: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: '80%',
    height: '80%',
  },

  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 4,
  },

  title: {
    marginTop: 10,
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  price: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  addButton: {
    marginTop: 10,
    backgroundColor: '#1F3D2B',
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
});


