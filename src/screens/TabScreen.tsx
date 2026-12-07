import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TABS, TabKey } from '../components/TabBar';
import { colors } from '../theme/colors';

export default function TabScreen({ tab }: { tab: TabKey }) {
  const insets = useSafeAreaInsets();
  const meta = TABS.find((t) => t.key === tab)!;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 28 }]}>
      <Text style={styles.title}>{meta.label}</Text>
      <View style={styles.center}>
        <View style={styles.emblem}>
          <Ionicons name={meta.icon} size={30} color={colors.iconInactive} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 28,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: '600',
    letterSpacing: -0.6,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 120,
  },
  emblem: {
    width: 76,
    height: 76,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
  },
});
