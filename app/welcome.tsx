import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import { XendColors, XendSpace } from '@/constants/xend-theme';
import { PrimaryButton } from '@/components/PrimaryButton';
import { XendLogo } from '@/components/XendLogo';
import { TrustFooter } from '@/components/TrustFooter';

export default function Welcome() {
const router = useRouter();

return (
<View style={styles.container}>

{/* TOP LOGO */}
<View style={styles.top}>
<XendLogo />
</View>

{/* TEXT */}
<View style={styles.center}>
<Text style={styles.title}>Welcome to the Future of finance</Text>

<Text style={styles.sub}>
To get started, create an account. If you already have one, we’ll log you in.
</Text>
</View>

{/* BUTTONS */}
<View style={styles.buttons}>

{/* EMAIL */}
<PrimaryButton
label="Continue with Email"
variant="blue"
onPress={() => router.push('/(auth)/email')}
left={<Ionicons name="mail-outline" size={18} color="#fff" />}
/>

{/* GOOGLE */}
<PrimaryButton
label="Continue with Google"
variant="outline"
onPress={() => {}}
left={<Ionicons name="logo-google" size={18} color="#fff" />}
/>

{/* APPLE */}
<PrimaryButton
label="Continue with Apple"
variant="navy"
onPress={() => {}}
left={<Ionicons name="logo-apple" size={18} color="#fff" />}
/>

</View>

{/* FOOTER */}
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
paddingTop: 60,
paddingBottom: 20,
},

top: {
alignItems: 'center',
},

center: {
marginTop: 40,
},

title: {
color: '#fff',
fontSize: 26,
fontWeight: '800',
textAlign: 'center',
},

sub: {
color: XendColors.textSecondary,
fontSize: 14,
textAlign: 'center',
marginTop: 12,
lineHeight: 20,
},

buttons: {
gap: 14,
marginTop: 40,
},
});