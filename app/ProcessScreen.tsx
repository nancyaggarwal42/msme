import React from 'react';
import {ScrollView, View, Text, StyleSheet, Linking, TouchableOpacity} from 'react-native';
import {MaterialIcons, Entypo, FontAwesome} from '@expo/vector-icons';

export default function ProcessScreen(){
    const steps = [
        {
            title: 'Access the Portal',
            desc: 'Visit the official Udyam Registration portal at udyamregistration.gov.in',
            icon: <Entypo name='globe' size={24} color='#4CAF50'/>
        },
        {
            title: 'AAdhar Verification',
            desc: 'Enter Aadhaar and name, validate with OTP.',
            icon: <MaterialIcons name='verified-user' size={24} color='#2196F3'/>,
        },
        {
            title: 'PAN Verification',
            desc: 'Enter PAN and validate your organization type.',
            icon: <MaterialIcons name='account-balance' size={24} color='#FF9800'/>
        },
        {
            title: 'Business Details',
            desc: 'Provide business name, type, NIC code, etc.',
            icon: <FontAwesome name='building' size={24} color='#00BCD4'/>
        },
            {
      title: 'Investment & Turnover',
      desc: 'Declare investment/turnover and submit.',
      icon: <Entypo name="credit-card" size={24} color="#FF5722" />,
    },
    {
      title: 'Final Submission',
      desc: 'Enter final OTP, submit and receive certificate.',
      icon: <MaterialIcons name="check-circle" size={24} color="#4CAF50" />,
    },
    {
      title: 'Download Certificate',
      desc: 'Print it from the "Print Udyam Certificate" page.',
      icon: <MaterialIcons name="print" size={24} color="#9C27B0" />,
    },
    ];

     return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>MSME Registration Process</Text>
      {steps.map((step, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.icon}>{step.icon}</View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.desc}>{step.desc}</Text>
          </View>
        </View>
      ))}
      <View style={styles.end}>
      <TouchableOpacity onPress={() => Linking.openURL('udyamregistartion.gov.in')}>
        <Text style={styles.Link}>udyamregistration.gov.in</Text>
      </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#121212',
  },
  header: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  icon: {
    marginRight: 12,
    marginTop: 4,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  desc: {
    color: '#BBBBBB',
    fontSize: 14,
  },
  end: {
    alignItems: 'center',
    marginTop: 20,
  },
  Link: {
    fontSize: 16,
    color: '#007BFF',
    textDecorationLine: 'underline',
    
  },
});
