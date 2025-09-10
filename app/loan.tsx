import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LoanScreen() {
  const router = useRouter();

  const loan = {
    name: "Credit Guarantee Loan",
    amount: "₹5,00,000",
    interestRate: "8.5% per annum",
    tenure: "5 years",
    status: "Active",
    sanctionedDate: "10 Feb 2024",
    nextDueDate: "10 Sep 2025",
    bank: "SBI",
    accountNumber: "XXXX1234"
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push('/dashboard')}>
        <Ionicons name="arrow-back" size={24} color="#333" />
        <Text style={styles.backText}>Back to Dashboard</Text>
      </TouchableOpacity>

      {/* Heading */}
      <Text style={styles.heading}>Your Loan Details</Text>

      {/* Loan Card */}
      <View style={styles.card}>
        <Text style={styles.loanName}>{loan.name}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Amount:</Text> {loan.amount}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Interest Rate:</Text> {loan.interestRate}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Tenure:</Text> {loan.tenure}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Status:</Text> {loan.status}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Sanctioned On:</Text> {loan.sanctionedDate}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Next Due Date:</Text> {loan.nextDueDate}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Bank:</Text> {loan.bank}</Text>
        <Text style={styles.detail}><Text style={styles.label}>Account #:</Text> {loan.accountNumber}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: '#f9f9f9',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  backText: {
    fontSize: 16,
    marginLeft: 8,
    color: '#333',
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  loanName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    color: '#2e7d32',
  },
  detail: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  label: {
    fontWeight: '600',
    color: '#111',
  },
});
