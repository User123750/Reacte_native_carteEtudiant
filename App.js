import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      
      <View style={styles.header}>
        
        <Image
          source={require('./assets/logo.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />
       
       
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Nom: <Text style={styles.value}>Assouli</Text></Text>
        <Text style={styles.label}>Prénom: <Text style={styles.value}>Rihab</Text></Text>
        <Text style={styles.label}>Année universitaire: <Text style={styles.value}>2025 / 2026</Text></Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    width: 120,
    height: 80,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
    marginLeft: 16,
  },
  infoContainer: {
    alignItems: 'flex-start',
    gap: 15,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
