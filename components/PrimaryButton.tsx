import { XendColors, XendRadii } from '@/constants/xend-theme';
import * as Haptics from 'expo-haptics';
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

type Props ={
    label: string;
    onPress: () => void;
    variant?: 'navy' | 'blue' | 'outline';
    style?: ViewStyle;
    left?: ReactNode;
};
export function PrimaryButton({ label, onPress, variant = 'navy', style, left }: Props)
{
    const isOutline = variant === 'outline';
  return (
    <Pressable
      onPress={() => {
        if (process.env.EXPO_OS === 'ios')
        {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        onPress();
      }}
      style={({ pressed}) =>[
        styles.base,
        variant === 'blue' && styles.blue,
        variant === 'navy' && styles.navy,
        isOutline && styles.outline,
        pressed && { opacity: 0.92},
        style,
      ]}
      >
        {left ? (
            <View style={styles.row}>
                {left}
                <Text style={[styles.label, isOutline && styles.labelOutline]}>
                    {label}
                </Text>
            </View>
        ) : (
      <Text style={[styles.label, isOutline && styles.labelOutline]}>
                    {label}
                </Text>
        )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: XendRadii.pill,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  blue: { backgroundColor: XendColors.primaryBlue },
  navy: { backgroundColor: XendColors.navyButton },
  outline: { backgroundColor: 'transparent', borderWidth: 1,
    borderColor: XendColors.primaryBlue,
   },
   row: {flexDirection: 'row', alignItems: 'center', gap: 12},
   label: {color: XendColors.white, fontSize: 16, fontWeight: '700'},
   labelOutline: { color: XendColors.white},
});