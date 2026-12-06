import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    const h = parseFloat(hours);
    const r = parseFloat(rate);
    const t = parseFloat(taxRate);

    if (isNaN(h) || isNaN(r) || isNaN(t)) {
      setError('Please enter valid numbers for all fields.');
      setResult(null);
      return;
    }
    if (h < 0 || r < 0 || t < 0 || t > 100) {
      setError('Hours and rate must be non-negative; tax rate must be 0–100.');
      setResult(null);
      return;
    }
    setError('');

    const taxRateDecimal = t / 100;
    let pay, overtimePay;
    if (h <= 40) {
      pay = h * r;
      overtimePay = 0;
    } else {
      pay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }
    const totalPay = pay + overtimePay;
    const tax = pay * taxRateDecimal;

    setResult({ pay, overtimePay, totalPay, tax });
  };

  const clearAll = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setResult(null);
    setError('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Hours Worked</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
        placeholder="e.g. 45"
      />

      <Text style={styles.label}>Hourly Rate</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
        placeholder="e.g. 20"
      />

      <Text style={styles.label}>Tax Rate (%)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
        placeholder="e.g. 10"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.button} onPress={calculate}>
        <Text style={styles.buttonText}>Calculate</Text>
      </Pressable>
      <Pressable style={styles.buttonSecondary} onPress={clearAll}>
        <Text style={styles.buttonText}>Clear</Text>
      </Pressable>
      <Pressable style={styles.buttonSecondary} onPress={() => navigation.navigate('About')}>
        <Text style={styles.buttonText}>Go to About</Text>
      </Pressable>

      {result && (
        <View style={styles.results}>
          <Text style={styles.resultText}>Pay: {result.pay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Overtime Pay: {result.overtimePay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Total Pay: {result.totalPay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Tax: {result.tax.toFixed(2)}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 6,
    padding: 8,
    marginTop: 4,
    fontSize: 16,
  },
  error: { color: 'red', marginTop: 10 },
  button: {
    backgroundColor: '#1e88e5',
    padding: 12,
    borderRadius: 6,
    marginTop: 16,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#546e7a',
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  results: { marginTop: 20, padding: 12, backgroundColor: '#e8f5e9', borderRadius: 6 },
  resultText: { fontSize: 16, marginVertical: 2 },
});