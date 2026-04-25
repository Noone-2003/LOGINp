import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

import { XendColors, XendSpace, XendRadii } from '@/constants/xend-theme';
import { SupportChatButton } from '@/components/SupportChatButton';

export default function Home() {
return (
<ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>

{/* HEADER */}
<View style={styles.header}>
<View style={styles.avatar} />

<View style={{ flex: 1 }}>
<Text style={styles.name}>Hi, Nwekenze Chiemerie</Text>
<Text style={styles.sub}>Start saving now</Text>
</View>

<SupportChatButton />
</View>

{/* BALANCE CARD */}
<View style={styles.balanceCard}>
<View style={styles.rowBetween}>
<Text style={styles.balanceLabel}>PORTFOLIO BALANCE</Text>

<Pressable style={styles.historyRow}>
<Ionicons name="time-outline" size={14} color="#fff" />
<Text style={styles.historyText}>Transaction History</Text>
</Pressable>
</View>

<Text style={styles.balance}>₦2,450,120.00</Text>
</View>

{/* TOTAL SAVINGS */}
<View style={styles.savingsCard}>
<View style={styles.savingsLeft}>
<View style={styles.iconBox}>
<MaterialCommunityIcons name="piggy-bank" size={20} color={XendColors.primaryBlue} />
</View>

<View>
<Text style={styles.savingsTitle}>Total Savings</Text>
<Text style={styles.savingsAmount}>₦890,000.00</Text>
</View>
</View>

<Pressable style={styles.planBtn}>
<Text style={styles.planText}>Plans</Text>
</Pressable>
</View>

{/* QUICK ACTIONS */}
<Text style={styles.section}>QUICK ACTIONS</Text>

<View style={styles.grid}>
{[
{ icon: 'swap-horizontal', label: 'To Bank' },
{ icon: 'arrow-down', label: 'Withdraw' },
{ icon: 'wallet', label: 'Save' },
{ icon: 'trending-up', label: 'Invest' },
{ icon: 'flash', label: 'High Yield' },
{ icon: 'repeat', label: 'Swap' },
].map((item, i) => (
<Pressable key={i} style={styles.action}>
<View style={styles.actionIcon}>
<Ionicons name={item.icon as any} size={22} color="#000" />
</View>
<Text style={styles.actionText}>{item.label}</Text>
</Pressable>
))}
</View>

{/* TODO */}
<Text style={styles.section}>TO DO</Text>

{[
'Update your profile',
'Verify your Phone Number',
'Complete KYC process'
].map((item, i) => (
<View key={i} style={styles.todo}>
<Ionicons name="square-outline" size={20} color={XendColors.primaryBlue} />
<Text style={styles.todoText}>{item}</Text>
</View>
))}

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
alignItems: 'center',
paddingHorizontal: XendSpace.screenX,
marginTop: 20,
gap: 12,
},

avatar: {
width: 48,
height: 48,
borderRadius: 24,
borderWidth: 2,
borderColor: XendColors.primaryBlue,
},

name: {
color: '#fff',
fontSize: 18,
fontWeight: '700',
},

sub: {
color: XendColors.textSecondary,
fontSize: 12,
},

balanceCard: {
margin: 20,
padding: 20,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.primaryBlue,
},

rowBetween: {
flexDirection: 'row',
justifyContent: 'space-between',
},

historyRow: {
flexDirection: 'row',
alignItems: 'center',
gap: 6,
},

historyText: {
color: '#fff',
fontSize: 12,
},

balanceLabel: {
color: '#cfd6ff',
fontSize: 12,
},

balance: {
color: '#fff',
fontSize: 26,
fontWeight: '800',
marginTop: 10,
},

savingsCard: {
marginHorizontal: 20,
backgroundColor: XendColors.card,
padding: 16,
borderRadius: XendRadii.lg,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},

savingsLeft: {
flexDirection: 'row',
alignItems: 'center',
gap: 10,
},

iconBox: {
width: 40,
height: 40,
borderRadius: 10,
backgroundColor: '#E8EEFB',
justifyContent: 'center',
alignItems: 'center',
},

savingsTitle: {
color: '#aaa',
fontSize: 12,
},

savingsAmount: {
color: '#fff',
fontSize: 16,
marginTop: 2,
},

planBtn: {
borderWidth: 1,
borderColor: XendColors.primaryBlue,
paddingHorizontal: 14,
paddingVertical: 6,
borderRadius: 20,
},

planText: {
color: XendColors.primaryBlue,
},

section: {
color: XendColors.textMuted,
marginTop: 20,
marginLeft: 20,
fontSize: 12,
},

grid: {
flexDirection: 'row',
flexWrap: 'wrap',
justifyContent: 'space-between',
padding: 20,
},

action: {
width: '30%',
alignItems: 'center',
marginBottom: 20,
},

actionIcon: {
width: 60,
height: 60,
borderRadius: 16,
backgroundColor: '#E8EEFB',
justifyContent: 'center',
alignItems: 'center',
},

actionText: {
color: '#aaa',
marginTop: 6,
},

todo: {
marginHorizontal: 20,
backgroundColor: XendColors.card,
padding: 16,
borderRadius: 12,
flexDirection: 'row',
alignItems: 'center',
gap: 10,
marginTop: 10,
},

todoText: {
color: '#fff',
},
});