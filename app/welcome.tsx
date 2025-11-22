import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Pastikan Anda sudah menginstal paket-paket ini:
// npm install expo-linear-gradient
// expo install @expo/vector-icons

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#4a6fe6', '#7292f7', '#a1c2ff']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          <View style={styles.cardContainer}>
            {/* Representasi visual untuk kartu */}
            <View style={styles.cardShape} />
          </View>
          <Text style={styles.title}>MJF Finance</Text>
          <Text style={styles.subtitle}>
            Mengatur keuangan dan mengelola keuangan anda menjadi lebih mudah.
          </Text>
        </View>
        
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={() => router.push('/')}
          >
            <Ionicons name="arrow-forward" size={30} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: -100,
  },
  cardContainer: {
    width: 250,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
  },
  cardShape: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 30,
    transform: [{ rotate: '-15deg' }],
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 25,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    right: 30,
  },
  nextButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});