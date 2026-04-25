import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

import { XendColors, XendSpace, XendRadii } from '@/constants/xend-theme';
import { SupportChatButton } from '@/components/SupportChatButton';

export default function Plans() {
return (
<View style={styles.container}>
<ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 120 }}>

{/* HEADER */}
<View style={styles.header}>
<Text style={styles.title}>Plans</Text>
<SupportChatButton />
</View>

{/* TOP CARD */}
<View style={styles.topCard}>
<Text style={styles.topLabel}>SAVINGS PLAN</Text>
<Text style={styles.topAmount}>USD 0.00</Text>

<Pressable style={styles.topBtn}>
<Text style={styles.topBtnText}>View Plans</Text>
</Pressable>
</View>

{/* ACTION CARDS GRID */}
<View style={styles.grid}>

{/* CREATE PLAN */}
<Pressable style={[styles.card, styles.orangeBorder]}>
<View style={[styles.iconBox, { backgroundColor: '#FFF3E8' }]}>
<Ionicons name="add" size={22} color={XendColors.orange} />
</View>

<Text style={styles.cardTitle}>Create Plan</Text>
<Text style={styles.cardSub}>Create a new fixed savings plan</Text>
</Pressable>

{/* CALCULATOR */}
<Pressable style={[styles.card, styles.blueBorder]}>
<View style={[styles.iconBox, { backgroundColor: '#1E3A5F' }]}>
<MaterialCommunityIcons
name="calculator-variant-outline"
size={22}
color="#6B8FC7"
/>
</View>

<Text style={styles.cardTitle}>Interest Calculator</Text>
<Text style={styles.cardSub}>Calculate the interest on your savings</Text>
</Pressable>

</View>

{/* ALL SAVINGS PLANS */}
<Text style={styles.sectionTitle}>ALL SAVINGS PLANS</Text>

<View style={styles.plansRow}>
{/* FLEXIBLE SAVINGS */}
<View style={styles.planCard}>
<Text style={styles.planLabel}>FLEXIBLE SAVINGS</Text>
<Text style={styles.planAmount}>$0.00</Text>

<Pressable style={styles.planBtn}>
<View style={styles.planBtnIcon}>
<Ionicons name="add" size={18} color="#fff" />
</View>
<Text style={styles.planBtnText}>ADD FUNDS</Text>
</Pressable>
</View>

{/* FIXED SAVINGS */}
<View style={styles.planCard}>
<Text style={styles.planLabel}>FIXED SAVINGS</Text>
<Text style={styles.planAmount}>$0.00</Text>

<Pressable style={styles.planBtn}>
<View style={styles.planBtnIcon}>
<Ionicons name="list" size={16} color="#fff" />
</View>
<Text style={styles.planBtnText}>VIEW ALL PLANS</Text>
</Pressable>
</View>
</View>

{/* TODAY'S RATE */}
<Text style={styles.sectionTitle}>TODAY&apos;S RATE</Text>
<Text style={styles.rateText}>
This rate is updated daily (Apr 13, 2026 02:43 AM)
</Text>

</ScrollView>

</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: XendColors.background,
},

scrollView: {
flex: 1,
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

topCard: {
margin: 20,
padding: 20,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.primaryBlue,
},

topLabel: {
color: '#cfd6ff',
fontSize: 12,
letterSpacing: 1,
fontWeight: '600',
},

topAmount: {
color: '#fff',
fontSize: 32,
fontWeight: '800',
marginTop: 8,
},

topBtn: {
marginTop: 14,
alignSelf: 'flex-start',
paddingHorizontal: 14,
paddingVertical: 6,
borderRadius: 20,
backgroundColor: 'rgba(255,255,255,0.2)',
},

topBtnText: {
color: '#fff',
fontSize: 12,
},

grid: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingHorizontal: 20,
gap: 12,
},

card: {
flex: 1,
padding: 16,
borderRadius: XendRadii.lg,
backgroundColor: XendColors.card,
},

orangeBorder: {
borderWidth: 1.5,
borderColor: XendColors.orange,
},

blueBorder: {
borderWidth: 1.5,
borderColor: XendColors.primaryBlue,
},

iconBox: {
width: 44,
height: 44,
borderRadius: 12,
justifyContent: 'center',
alignItems: 'center',
marginBottom: 12,
},

cardTitle: {
color: '#fff',
fontSize: 15,
fontWeight: '700',
},

cardSub: {
color: XendColors.textSecondary,
fontSize: 13,
marginTop: 4,
lineHeight: 18,
},

sectionTitle: {
color: '#888',
fontSize: 12,
fontWeight: '700',
letterSpacing: 1.5,
marginTop: 25,
marginBottom: 12,
paddingHorizontal: 20,
},

plansRow: {
flexDirection: 'row',
paddingHorizontal: 20,
gap: 12,
},

planCard: {
flex: 1,
backgroundColor: XendColors.card,
borderRadius: XendRadii.lg,
padding: 16,
},

planLabel: {
color: '#888',
fontSize: 11,
fontWeight: '700',
letterSpacing: 1,
marginBottom: 10,
},

planAmount: {
color: '#fff',
fontSize: 28,
fontWeight: '800',
marginBottom: 16,
},

planBtn: {
flexDirection: 'row',
alignItems: 'center',
gap: 8,
},

planBtnIcon: {
width: 32,
height: 32,
borderRadius: 16,
backgroundColor: XendColors.primaryBlue,
justifyContent: 'center',
alignItems: 'center',
},

planBtnText: {
color: '#fff',
fontSize: 11,
fontWeight: '700',
letterSpacing: 0.5,
},

rateText: {
color: '#888',
fontSize: 14,
paddingHorizontal: 20,
},

bottomNav: {
position: 'absolute',
bottom: 0,
left: 0,
right: 0,
flexDirection: 'row',
backgroundColor: '#1C1C1E',
paddingTop: 8,
paddingBottom: 30,
paddingHorizontal: 10,
borderTopWidth: 0.5,
borderTopColor: '#333',
},

tabItem: {
flex: 1,
alignItems: 'center',
justifyContent: 'flex-end',
},

tabLabel: {
color: '#666',
fontSize: 11,
marginTop: 4,
},

tabLabelActive: {
color: '#fff',
fontWeight: '600',
},

centerTab: {
width: 56,
height: 56,
borderRadius: 28,
backgroundColor: XendColors.primaryBlue,
justifyContent: 'center',
alignItems: 'center',
marginTop: -28,
borderWidth: 4,
borderColor: XendColors.background,
},
});
