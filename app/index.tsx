import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { FlatList, SafeAreaView, ScrollView, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- DEFINISI TIPE DATA (INTERFACES) UNTUK TYPESCRIPT ---

interface CardData {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  colors: string[];
}

interface TransactionItem {
  id: string;
  type: string;
  category: string;
  amount: string;
  status: string | null;
  iconColor: string;
}

interface ActionButton {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}

// --- DATA DUMMY ---
const cardData: CardData[] = [
  { id: '1', title: 'Pemasukan', subtitle: 'MJF Finance', amount: 'Rp.200.000', colors: ['#6a40ef', '#9e7cfc'] },
  { id: '2', title: 'Pengeluaran', subtitle: 'MJF Finance', amount: '-Rp.200.000', colors: ['#42a3eb', '#87c6f0'] },
  { id: '3', title: 'Total Saldo', subtitle: 'MJF Finance', amount: 'Rp.0', colors: ['#28bf87', '#5cd6a5'] },
];

const transactionHistory = [
  {
    title: 'Histori',
    data: [
      { id: '1', type: 'Pemasukan', category: 'Pelunasan', amount: '+ Rp.200.000', status: null, iconColor: '#28bf87' },
      { id: '2', type: 'Pengeluaran', category: 'Kasbon', amount: '- Rp.200.000', status: 'Bayar', iconColor: '#ef4444' },
      { id: '3', type: 'Pengeluaran', category: 'Kasbon', amount: '- Rp.200.000', status: 'Di Bayar', iconColor: '#ef4444' },
    ] as TransactionItem[]
  }
];

const actionButtons: ActionButton[] = [
  { id: '1', icon: 'wallet-outline', label: 'Input' },
  { id: '2', icon: 'swap-horizontal-outline', label: 'Pengeluaran' },
  { id: '3', icon: 'card-outline', label: 'Total Saldo' },
];

// --- KOMPONEN UTAMA (MENU SCREEN) ---
export default function MenuScreen() {
  const renderCardItem = ({ item }: { item: CardData }) => (
    <LinearGradient colors={item.colors} style={styles.card}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      <Text style={styles.cardAmount}>{item.amount}</Text>
      <Text style={styles.cardMJF}>MJF</Text>
    </LinearGradient>
  );

  const renderActionButton = ({ item }: { item: ActionButton }) => (
    <TouchableOpacity style={styles.actionButton}>
      <Ionicons name={item.icon} size={30} color="#6a40ef" />
      <Text style={styles.actionLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  const renderTransactionItem = ({ item }: { item: TransactionItem }) => (
    <View style={styles.transactionItem}>
      <View style={[styles.transactionIconContainer, { backgroundColor: `${item.iconColor}1a` }]}>
        <Ionicons name="receipt-outline" size={24} color={item.iconColor} />
      </View>
      <View style={styles.transactionTextContainer}>
        <Text style={styles.transactionType}>{item.type}</Text>
        <Text style={styles.transactionCategory}>{item.category}</Text>
      </View>
      <View style={styles.transactionRightContainer}>
        <Text style={[styles.transactionAmount, { color: item.amount.startsWith('+') ? '#28bf87' : '#ef4444' }]}>
          {item.amount}
        </Text>
        {item.status && (
          <View style={[styles.statusBadge, { backgroundColor: item.status === 'Bayar' ? '#ef4444' : '#28bf87' }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome,</Text>
          <Text style={styles.mjfText}>MJF Finance</Text>
        </View>

        <View style={styles.cardListContainer}>
          <FlatList
            data={cardData}
            renderItem={renderCardItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardList}
          />
        </View>

        <View style={styles.actionButtonsContainer}>
          <FlatList
            data={actionButtons}
            renderItem={renderActionButton}
            keyExtractor={item => item.id}
            numColumns={3}
            scrollEnabled={false}
            columnWrapperStyle={styles.actionButtonRow}
          />
        </View>

        <View style={styles.historyContainer}>
          <SectionList
            sections={transactionHistory}
            keyExtractor={(item) => item.id}
            renderItem={renderTransactionItem}
            renderSectionHeader={({ section: { title } }) => (
              <Text style={styles.historyTitle}>{title}</Text>
            )}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <Ionicons name="home" size={24} color="#fff" />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="search-outline" size={24} color="#a0a0a0" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="mail-outline" size={24} color="#a0a0a0" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- STYLE SHEET (CSS) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  welcomeText: {
    fontSize: 24,
    color: '#888',
    fontWeight: 'normal',
  },
  mjfText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  cardListContainer: {
    paddingVertical: 20,
    marginLeft: 20,
  },
  cardList: {
    paddingRight: 40,
  },
  card: {
    width: 250,
    height: 150,
    borderRadius: 20,
    justifyContent: 'space-between',
    padding: 20,
    marginRight: 20,
  },
  cardTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  cardAmount: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  cardMJF: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.7)',
    position: 'absolute',
    bottom: 20,
    right: 20,
    fontWeight: 'bold',
  },
  actionButtonsContainer: {
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },
  actionButtonRow: {
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  actionLabel: {
    marginTop: 5,
    fontSize: 12,
    color: '#333',
  },
  historyContainer: {
    margin: 20,
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  transactionIconContainer: {
    padding: 10,
    borderRadius: 10,
  },
  transactionTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  transactionType: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionCategory: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  transactionRightContainer: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusBadge: {
    marginTop: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6a40ef',
    borderRadius: 25,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 5,
    height: 50,
  },
  navTextActive: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
  }
});