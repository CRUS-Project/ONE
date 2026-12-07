import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, colors } from '../theme/colors';
import GradientText from './GradientText';

const LETTERS = ['O', 'N', 'E'];

// Her harf, sürekli bir geçiş oluşturacak şekilde paletin bir bölümünü taşır.
const LETTER_GRADIENTS: [string, string][] = [
  [brandGradient[0], brandGradient[1]],
  [brandGradient[1], brandGradient[2]],
  [brandGradient[2], brandGradient[3]],
];

type Props = { onFinish: () => void };

export default function SplashIntro({ onFinish }: Props) {
  const letters = useRef(LETTERS.map(() => new Animated.Value(0))).current;
  const line = useRef(new Animated.Value(0)).current;
  const exit = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ease = Easing.bezier(0.22, 1, 0.36, 1);

    const sequence = Animated.sequence([
      Animated.delay(250),
      Animated.stagger(
        160,
        letters.map((v) =>
          Animated.timing(v, { toValue: 1, duration: 900, easing: ease, useNativeDriver: true }),
        ),
      ),
      Animated.timing(line, { toValue: 1, duration: 700, easing: ease, useNativeDriver: true }),
      Animated.delay(500),
      Animated.timing(exit, { toValue: 1, duration: 650, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
    ]);

    sequence.start(({ finished }) => finished && onFinish());
    return () => sequence.stop();
  }, []);

  const wordStyle = {
    opacity: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
    transform: [{ scale: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) }],
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.center, wordStyle]}>
        <View style={styles.word}>
          {LETTERS.map((char, i) => (
            <Animated.View
              key={char}
              style={{
                marginHorizontal: 10,
                opacity: letters[i],
                transform: [
                  { translateY: letters[i].interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                  { scale: letters[i].interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
                ],
              }}
            >
              <GradientText colors={LETTER_GRADIENTS[i]} style={styles.letter}>
                {char}
              </GradientText>
            </Animated.View>
          ))}
        </View>
        <Animated.View style={[styles.line, { opacity: line, transform: [{ scaleX: line }] }]}>
          <LinearGradient
            colors={brandGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center' },
  word: { flexDirection: 'row' },
  letter: {
    color: colors.textPrimary,
    fontSize: 64,
    fontWeight: '300',
    letterSpacing: 0,
  },
  line: {
    marginTop: 18,
    width: 56,
    height: 2,
    borderRadius: 1,
    overflow: 'hidden',
  },
});
