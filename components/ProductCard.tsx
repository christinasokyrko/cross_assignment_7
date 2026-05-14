import React, {memo, useMemo, useState} from 'react';
import {
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ImageSourcePropType,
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
};

const {width} = Dimensions.get('window');
const cardWidth = width / 2 - 30;

const ProductCard = ({title, price, image, imageUrl, onPress}: Props) => {
  const [liked, setLiked] = useState(false);
  const {colors} = useTheme();

  const imageSource = useMemo(() => {
    return imageUrl ? {uri: imageUrl} : image;
  }, [imageUrl, image]);

  console.log('ProductCard render:', title);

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
            fill={liked ? '#1F3D2B' : 'none'}
          />
        </TouchableOpacity>
      </LinearGradient>

      <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
      <Text style={[styles.price, {color: colors.secondaryText}]}>{price}</Text>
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
});

