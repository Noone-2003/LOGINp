import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

import { XendColors, XendSpace, XendRadii } from '@/constants/xend-theme';
import { SupportChatButton } from '@/components/SupportChatButton';

export default function Referral() {
return (
<ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>

{/* HEADER */}
<View style={styles.header}>
<Text style={styles.title}>Referral</Text>
<SupportChatButton />
</View>

{/* REWARD CARD */}
<View style={styles.rewardCard}>
<Ionicons name="gift-outline" size={28} color="#fff" />

<Text style={styles.rewardTitle}>Earn Rewards</Text>
<Text style={styles.rewardSub}>
Invite friends and earn bonuses when they start saving
</Text>
</View>

{/* REFERRAL CODE CARD */}
<View style={styles.codeCard}>
<Text style={styles.codeLabel}>YOUR REFERRAL CODE</Text>

<View style={styles.codeRow}>
<Text style={styles.code}>XEND-NWEKENZE</Text>

<Pressable style={styles.copyBtn}>
<Ionicons name="copy-outline" size={18} color="#fff" />
</Pressable>
</View>

{/* SHARE BUTTON */}
<Pressable style={styles.shareBtn}>
<Ionicons name="share-social-outline" size={18} color="#fff" />
<Text style={styles.shareText}>Share Invite</Text>
</Pressable>
</View>

{/* STATS */}
<Text style={styles.section}>REFERRAL STATS</Text>

<View style={styles.statsRow}>
<View style={styles.statBox}>
<Text style={styles.statValue}>0</Text>
<Text style={styles.statLabel}>Invites</Text>
</View>

<View style={styles.statBox}>
<Text style={styles.statValue}>₦0.00</Text>
<Text style={styles.statLabel}>Earned</Text>
</View>
</View>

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

rewardCard: {
margin: 20,
padding: 24,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.primaryBlue,
alignItems: 'center',
},

rewardTitle: {
color: '#fff',
fontSize: 18,
fontWeight: '700',
marginTop: 10,
},

rewardSub: {
color: '#cfd6ff',
fontSize: 12,
marginTop: 6,
textAlign: 'center',
},

codeCard: {
marginHorizontal: 20,
marginTop: 10,
padding: 20,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.card,
},

codeLabel: {
color: XendColors.textMuted,
fontSize: 11,
},

codeRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginTop: 10,
},

code: {
color: '#fff',
fontSize: 18,
fontWeight: '700',
letterSpacing: 1,
},

copyBtn: {
padding: 10,
borderRadius: 10,
backgroundColor: XendColors.primaryBlue,
},

shareBtn: {
flexDirection: 'row',
justifyContent: 'center',
alignItems: 'center',
gap: 8,
marginTop: 16,
paddingVertical: 12,
borderRadius: 24,
backgroundColor: XendColors.primaryBlue,
},

shareText: {
color: '#fff',
fontWeight: '600',
},

section: {
color: XendColors.textMuted,
marginLeft: 20,
marginTop: 20,
fontSize: 12,
},

statsRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingHorizontal: 20,
marginTop: 10,
},

statBox: {
width: '48%',
backgroundColor: XendColors.card,
padding: 16,
borderRadius: XendRadii.lg,
alignItems: 'center',
},

statValue: {
color: '#fff',
fontSize: 18,
fontWeight: '700',
},

statLabel: {
color: XendColors.textSecondary,
fontSize: 12,
marginTop: 4,
},
});