import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';

type SplashScreenProps = {
  onFinish: () => void; // 👈 this fixes the error
};

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    setTimeout(() => {
      onFinish();
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('./../assets/logo/sandesh.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 180,
    height: 180,
  },
});

export default SplashScreen;
