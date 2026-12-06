import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>
      <Text style={styles.text}>Name: Omar Butt</Text>
      <Text style={styles.text}>Student ID: 101550625</Text>
      <Text style={styles.text}>Course: COMP3074</Text>
      <Text style={styles.text}>React Pay Calculator</Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Main')}>
        <Text style={styles.buttonText}>Back to Main</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 16, marginVertical: 4 },
  button: {
    backgroundColor: '#1e88e5',
    padding: 12,
    borderRadius: 6,
    marginTop: 24,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});