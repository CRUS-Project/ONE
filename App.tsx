import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashIntro from './src/components/SplashIntro';
import TabBar, { TabKey } from './src/components/TabBar';
import TabScreen from './src/screens/TabScreen';
import { colors } from './src/theme/colors';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="light" />
        {introDone ? <MainScreen /> : <SplashIntro onFinish={() => setIntroDone(true)} />}
      </View>
    </SafeAreaProvider>
  );
}

function MainScreen() {
  const [active, setActive] = useState<TabKey>('home');
  const [shown, setShown] = useState<TabKey>('home');
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 600,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: true,
    }).start();
  }, []);

  const change = (key: TabKey) => {
    if (key === active) return;
    setActive(key);
    Animated.timing(fade, {
      toValue: 0,
      duration: 140,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => {
      setShown(key);
      Animated.timing(fade, {
        toValue: 1,
        duration: 320,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#141416', '#050505', '#000000']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View
        style={[
          styles.root,
          {
            opacity: fade,
            transform: [{ translateY: fade.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
          },
        ]}
      >
        <TabScreen tab={shown} />
      </Animated.View>
      <TabBar active={active} onChange={change} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
