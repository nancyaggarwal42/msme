import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const schemes = [
  {
    title: 'Credit Guarantee Scheme (CGTMSE)',
    description: 'Guarantees loans for MSMEs without collateral.',
  },
  {
    title: 'Credit Linked Capital Subsidy (CLCSS)',
    description: 'Provides capital subsidy for tech upgradation.',
  },
  {
    title: 'PMEGP',
    description: 'Generate employment through micro enterprises.',
  },
  {
    title: 'Marketing Assistance Scheme',
    description: 'Helps MSMEs in marketing through exhibitions.',
  },
];

const loans = [
  {
    title: 'PMEGP Loan',
    description: 'Loan to start your business under PMEGP.',
  },
  {
    title: 'MUDRA Loan',
    description: 'Loans for small/micro enterprises with low interest.',
  },
  {
    title: 'Stand-Up India Loan',
    description: 'Loans for SC/ST and women entrepreneurs.',
  },
  {
    title: 'SIDBI Assistance',
    description: 'Working capital and term loan from SIDBI.',
  },
];

export default function MSMEUpdates() {
  const [activeTab, setActiveTab] = useState('schemes');

  const dataToShow = activeTab === 'schemes' ? schemes : loans;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📢 MSME Updates</Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'schemes' ? styles.activeTab : styles.inactiveTab]}
          onPress={() => setActiveTab('schemes')}
        >
          <Text style={styles.tabText}>Schemes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'loans' ? styles.activeTab : styles.inactiveTab]}
          onPress={() => setActiveTab('loans')}
        >
          <Text style={styles.tabText}>Loans</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.cardGrid}>
        {dataToShow.map((item, idx) => (
          <View key={idx} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0C0C0C',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#0c1222',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  activeTab: {
    backgroundColor: '#0c1222',
  },
  inactiveTab: {
    backgroundColor: '#e1e1e1',
  },
  cardGrid: {
    gap: 15,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0c1222',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
