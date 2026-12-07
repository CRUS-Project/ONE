import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

export type TabKey = 'home' | 'add' | 'collection' | 'explore' | 'me';

type IconName = keyof typeof Ionicons.glyphMap;

export const TABS: { key: TabKey; label: string; icon: IconName; activeIcon: IconName }[] = [
  { key: 'home', label: 'Ana sayfa', icon: 'home-outline', activeIcon: 'home' },
  { key: 'add', label: 'Ekle', icon: 'add-circle-outline', activeIcon: 'add-circle' },
  { key: 'collection', label: 'Koleksiyon', icon: 'albums-outline', activeIcon: 'albums' },
  { key: 'explore', label: 'Keşfet', icon: 'compass-outline', activeIcon: 'compass' },
  { key: 'me', label: 'Ben', icon: 'person-outline', activeIcon: 'person' },
];

type Props = { active: TabKey; onChange: (key: TabKey) => void };

const PANEL_PADDING = 8;
const INDICATOR_SIZE = 52;

export default function TabBar({ active, onChange }: Props) {
  const insets = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  const index = TABS.findIndex((t) => t.key === active);
  const position = useRef(new Animated.Value(index)).current;
  const appear = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(appear, {
      toValue: 1,
      duration: 700,
      delay: 150,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    Animated.spring(position, {
      toValue: index,
      useNativeDriver: true,
      damping: 18,
      stiffness: 180,
      mass: 0.9,
    }).start();
  }, [index]);

  const slot = width > 0 ? (width - PANEL_PADDING * 2) / TABS.length : 0;
  const translateX = position.interpolate({
    inputRange: TABS.map((_, i) => i),
    outputRange: TABS.map((_, i) => PANEL_PADDING + slot * i + (slot - INDICATOR_SIZE) / 2),
  });

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          bottom: Math.max(insets.bottom, 12) + 14,
          opacity: appear,
          transform: [{ translateY: appear.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }],
        },
      ]}
    >
      <View
        style={styles.panel}
        onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
        accessibilityRole="tablist"
      >
        {width > 0 && (
          <Animated.View style={[styles.indicator, { transform: [{ translateX }] }]} />
        )}
        {TABS.map((tab) => (
          <TabButton
            key={tab.key}
            tab={tab}
            focused={tab.key === active}
            onPress={() => onChange(tab.key)}
          />
        ))}
      </View>
    </Animated.View>
  );
}

function TabButton({
  tab,
  focused,
  onPress,
}: {
  tab: (typeof TABS)[number];
  focused: boolean;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const focus = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(focus, {
      toValue: focused ? 1 : 0,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [focused]);

  const pressTo = (v: number) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, damping: 15, stiffness: 300 }).start();

  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
      onPressIn={() => pressTo(0.86)}
      onPressOut={() => pressTo(1)}
      accessibilityRole="tab"
      accessibilityLabel={tab.label}
      accessibilityState={{ selected: focused }}
      hitSlop={6}
    >
      <Animated.View style={[styles.iconBox, { transform: [{ scale }] }]}>
        <Animated.View style={[styles.iconLayer, { opacity: focus.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }]}>
          <Ionicons name={tab.icon} size={24} color={colors.iconInactive} />
        </Animated.View>
        <Animated.View style={[styles.iconLayer, { opacity: focus }]}>
          <Ionicons name={tab.activeIcon} size={24} color={colors.iconActive} />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 440,
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: PANEL_PADDING,
    borderRadius: 30,
    backgroundColor: colors.panel,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.panelBorder,
    shadowColor: '#1B1B2F',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  indicator: {
    position: 'absolute',
    left: 0,
    top: (68 - INDICATOR_SIZE) / 2,
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: 20,
    backgroundColor: colors.indicator,
  },
  button: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: { width: 28, height: 28 },
  iconLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
