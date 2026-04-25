import { LabeledField } from '@/components/LabeledField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { TrustFooter } from '@/components/TrustFooter';
import { XendLogo } from '@/components/XendLogo';
import { XendColors, XendSpace } from '@/constants/xend-theme';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <XendLogo />

      <View style={styles.form}>
        <LabeledField label="Email" placeholder="Enter your email" />
        <LabeledField
          label="Password"
          placeholder="Enter your password"
          secure
          leftIcon="lock-closed-outline"
        />

        <PrimaryButton
          label="Login"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>

      <TrustFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
    paddingHorizontal: XendSpace.screenX,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  form: {
    gap: 20,
  },
});