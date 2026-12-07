import RNMaskedView from '@react-native-masked-view/masked-view';
import { ComponentType, ReactElement, ReactNode } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleProp, Text, TextStyle } from 'react-native';

// Paketin tür tanımı güncel React türleriyle uyumsuz; yalnızca tür düzeyinde sarılıyor.
const MaskedView = RNMaskedView as unknown as ComponentType<{
  maskElement: ReactElement;
  children: ReactNode;
}>;

type Props = {
  children: string;
  colors: readonly [string, string, ...string[]];
  style?: StyleProp<TextStyle>;
};

export default function GradientText({ children, colors, style }: Props) {
  return (
    <MaskedView maskElement={<Text style={style}>{children}</Text>}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <Text style={[style, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}
