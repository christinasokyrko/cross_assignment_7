import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../context/ThemeContext';
import BurgerIcon from '../assets/icons/circum_menu-burger.svg';

type Props = {
  title?: string;
};

const Header = ({title = 'StyleGO'}: Props) => {
  const navigation = useNavigation<any>();
  const {colors} = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderBottomColor: colors.card,
        },
      ]}>
      <Text style={[styles.logo, {color: colors.text}]}>
        Style<Text style={styles.logoItalic}>GO</Text>
      </Text>

      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        activeOpacity={0.7}>
        <BurgerIcon
  width={24}
  height={24}
  stroke={colors.text}
/>
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.select({
      ios: 50,
      android: 35,
    }),
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 25,
    fontWeight: '700',
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
    }),
  },

  logoItalic: {
    fontStyle: 'italic',
  },

  menuIcon: {
    fontSize: 28,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
}); 

