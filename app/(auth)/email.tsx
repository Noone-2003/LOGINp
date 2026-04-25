import { LabeledField } from '@/components/LabeledField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { XendColors, XendSpace } from '@/constants/xend-theme';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function EmailScreen() {
  return (
    <View style={styles.container}>
      <LabeledField label="Email Address" placeholder="Enter email" />

      <PrimaryButton
        label="Continue"
        onPress={() => router.push('/(auth)/login')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
    padding: XendSpace.screenX,
    justifyContent: 'center',
    gap: 20,
  },
});