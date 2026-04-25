import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

import { XendColors, XendSpace, XendRadii } from '@/constants/xend-theme';
import { SupportChatButton } from '@/components/SupportChatButton';

export default function Wallet() {
return (
<ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>

{/* HEADER */}
<View style={styles.header}>
<Text style={styles.title}>Wallets</Text>
<SupportChatButton />
</View>

{/* PORTFOLIO CARD */}
<View style={styles.card}>
<Text style={styles.cardLabel}>My Asset Portfolio</Text>
<Text style={styles.cardAmount}>$ 12,480.22</Text>

<View style={styles.cardActions}>
<Pressable style={styles.actionBtn}>
<Ionicons name="arrow-down" size={18} color="#fff" />
<Text style={styles.actionText}>Deposit</Text>
</Pressable>

<Pressable style={styles.actionBtn}>
<Ionicons name="arrow-up" size={18} color="#fff" />
<Text style={styles.actionText}>Withdraw</Text>
</Pressable>
</View>
</View>

{/* ASSETS LIST */}
<Text style={styles.section}>ASSETS</Text>

{[
{ name: 'CNGN', amount: '₦ 1,200,000', icon: 'logo-bitcoin' },
{ name: 'USDT', amount: '$ 2,400.00', icon: 'logo-usd' },
{ name: 'USDC', amount: '$ 1,100.00', icon: 'cash-outline' },
].map((item, i) => (
<Pressable key={i} style={styles.assetRow}>

{/* ICON */}
<View style={styles.assetIcon}>
<Ionicons name={item.icon as any} size={22} color="#000" />
</View>

{/* NAME + SUB */}
<View style={{ flex: 1 }}>
<Text style={styles.assetName}>{item.name}</Text>
<Text style={styles.assetSub}>Tap to view wallet</Text>
</View>

{/* AMOUNT */}
<Text style={styles.assetAmount}>{item.amount}</Text>

</Pressable>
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

card: {
margin: 20,
padding: 20,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.primaryBlue,
},

cardLabel: {
color: '#cfd6ff',
fontSize: 12,
},

cardAmount: {
color: '#fff',
fontSize: 28,
fontWeight: '800',
marginTop: 8,
},

cardActions: {
flexDirection: 'row',
gap: 12,
marginTop: 16,
},

actionBtn: {
flexDirection: 'row',
alignItems: 'center',
gap: 6,
backgroundColor: 'rgba(255,255,255,0.15)',
paddingHorizontal: 14,
paddingVertical: 8,
borderRadius: 20,
},

actionText: {
color: '#fff',
fontSize: 12,
},

section: {
color: XendColors.textMuted,
marginLeft: 20,
marginTop: 10,
fontSize: 12,
},

assetRow: {
flexDirection: 'row',
alignItems: 'center',
marginHorizontal: 20,
marginTop: 14,
padding: 14,
backgroundColor: XendColors.card,
borderRadius: 14,
},

assetIcon: {
width: 44,
height: 44,
borderRadius: 12,
backgroundColor: '#E8EEFB',
justifyContent: 'center',
alignItems: 'center',
marginRight: 12,
},

assetName: {
color: '#fff',
fontSize: 16,
fontWeight: '600',
},

assetSub: {
color: XendColors.textSecondary,
fontSize: 12,
},

assetAmount: {
color: '#fff',
fontSize: 14,
fontWeight: '600',
},
});
