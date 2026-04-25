import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

import { XendColors, XendSpace, XendRadii } from '@/constants/xend-theme';
import { SupportChatButton } from '@/components/SupportChatButton';

export default function Account() {
return (
<ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>

{/* HEADER */}
<View style={styles.header}>
<Text style={styles.title}>Account</Text>
<SupportChatButton />
</View>

{/* PROFILE CARD */}
<View style={styles.profileCard}>
<View style={styles.avatar} />

<View>
<Text style={styles.name}>Nwekenze_Chiemerie</Text>
<Text style={styles.email}>nwekenzeemi@gmail.com</Text>
</View>
</View>

{/* SETTINGS SECTION */}
<Text style={styles.section}>SETTINGS</Text>

{[
{ icon: 'person-outline', label: 'Account Settings' },
{ icon: 'call-outline', label: 'Verify Phone Number' },
{ icon: 'shield-checkmark-outline', label: 'KYC Verification' },
].map((item, i) => (
<Pressable key={i} style={styles.row}>
<View style={styles.left}>
<Ionicons name={item.icon as any} size={20} color="#000" style={styles.icon} />
<Text style={styles.rowText}>{item.label}</Text>
</View>

<Ionicons name="chevron-forward" size={18} color="#888" />
</Pressable>
))}

{/* SUPPORT SECTION */}
<Text style={styles.section}>SUPPORT</Text>

{[
{ icon: 'help-circle-outline', label: 'Help Center' },
{ icon: 'chatbubble-outline', label: 'Contact Support' },
{ icon: 'document-text-outline', label: 'Terms & Privacy' },
].map((item, i) => (
<Pressable key={i} style={styles.row}>
<View style={styles.left}>
<Ionicons name={item.icon as any} size={20} color="#000" style={styles.icon} />
<Text style={styles.rowText}>{item.label}</Text>
</View>

<Ionicons name="chevron-forward" size={18} color="#888" />
</Pressable>
))}

{/* LOGOUT */}
<Pressable style={styles.logout}>
<Ionicons name="log-out-outline" size={20} color="#FF4D4F" />
<Text style={styles.logoutText}>Log Out</Text>
</Pressable>

</ScrollView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: XendColors.background,
},

header: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
paddingHorizontal: XendSpace.screenX,
marginTop: 20,
},

title: {
color: '#fff',
fontSize: 28,
fontWeight: '800',
},

profileCard: {
flexDirection: 'row',
alignItems: 'center',
margin: 20,
padding: 16,
backgroundColor: XendColors.card,
borderRadius: XendRadii.lg,
gap: 12,
},

avatar: {
width: 50,
height: 50,
borderRadius: 25,
borderWidth: 2,
borderColor: XendColors.primaryBlue,
},

name: {
color: '#fff',
fontSize: 16,
fontWeight: '700',
},

email: {
color: XendColors.textSecondary,
fontSize: 12,
},

section: {
color: XendColors.textMuted,
marginLeft: 20,
marginTop: 10,
fontSize: 12,
},

row: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginHorizontal: 20,
marginTop: 10,
padding: 16,
backgroundColor: XendColors.card,
borderRadius: 12,
},

left: {
flexDirection: 'row',
alignItems: 'center',
gap: 10,
},

icon: {
backgroundColor: '#E8EEFB',
padding: 8,
borderRadius: 10,
},

rowText: {
color: '#fff',
fontSize: 14,
},

logout: {
flexDirection: 'row',
alignItems: 'center',
gap: 10,
marginHorizontal: 20,
marginTop: 30,
padding: 16,
backgroundColor: '#1A1A1A',
borderRadius: 12,
},

logoutText: {
color: '#FF4D4F',
fontWeight: '600',
},
});