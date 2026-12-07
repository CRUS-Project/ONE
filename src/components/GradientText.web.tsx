import { StyleProp, Text, TextStyle } from 'react-native';

type Props = {
  children: string;
  colors: readonly [string, string, ...string[]];
  style?: StyleProp<TextStyle>;
};

export default function GradientText({ children, colors, style }: Props) {
  const webStyle = {
    backgroundImage: `linear-gradient(135deg, ${colors.join(', ')})`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  } as unknown as TextStyle;
  return <Text style={[style, webStyle]}>{children}</Text>;
}
