import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

const LETTERS = ['O', 'N', 'E'];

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
            <Animated.Text
              key={char}
              style={[
                styles.letter,
                {
                  opacity: letters[i],
                  transform: [
                    { translateY: letters[i].interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                    { scale: letters[i].interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
                  ],
                },
              ]}
            >
              {char}
            </Animated.Text>
          ))}
        </View>
        <Animated.View
          style={[
            styles.line,
            { opacity: line, transform: [{ scaleX: line }] },
          ]}
        />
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
    fontWeight: '200',
    letterSpacing: 0,
    marginHorizontal: 10,
  },
  line: {
    marginTop: 18,
    width: 56,
    height: StyleSheet.hairlineWidth * 2,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: 1,
  },
});
