import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert,} from 'react-native';
import {MaterialIcons, Entypo} from '@expo/vector-icons';
import { useRouter } from 'expo-router';


type Document = {
  name: string;
  status: 'Verified' | 'Pending';
  fileUrl?: string;
}

const documents: Document[] = [
  {
    name: 'Udyog Aadhaar Certificate',
    status: 'Verified',
    fileUrl: 'https://example.com/udyog.pdf',
  },
  {
    name: 'PAN Card',
    status: 'Pending',
    fileUrl: 'https://example.com/pan.pdf',
  },
  {
    name: 'Aadhaar Card',
    status: 'Verified',
    fileUrl: 'https://example.com/aadhaar.pdf',
  },
  {
    name: 'Business License',
    status: 'Verified',
  },
];
  
    const [showFullName, setShowBusinessInfo] = useState(false);

    const businessDetails = {
      businessName: 'Sharma Textiles',
      businessType: 'Textiles',
      ownerName: 'Arpit Sharma',
      udyogAadhaarNumber: '1234567890',
    };

    // const maskedAadhaar ='*******$ {businessDetails.udyogAadhaarNumber.slice(-4)}';
  
const dashboard: React.FC = () => {
  const router = useRouter();
  const handleViewPress = (fileUrl?: string) => {
    if(fileUrl){
      Alert.alert('Open Document', 'Opening: ${fileUrl}');
    }
    else{
      Alert.alert('No Document Available');
    }
  };




  return(

    <ScrollView contentContainerStyle={styles.container}>
      {/* tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.tabButton} onPress={() => router.push('/loan')}>
          <Text style={styles.tabText}>Loan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton} onPress={() => router.push('/inventory')}>
          <Text style={styles.tabText}>Inventory</Text>
        </TouchableOpacity>
      </View>
      {/* box */}
      <View style={styles.box}>
        <Text style={styles.label}>Business Name: <Text style={styles.value}>{businessDetails.businessName}</Text></Text>
        <Text style={styles.label}>Business Type: <Text style={styles.value}>{businessDetails.businessType}</Text></Text>
        <Text style={styles.label}>Owner Name: <Text style={styles.value}>{businessDetails.ownerName}</Text></Text>
        <Text style={styles.label}>Udyog Aadhaar Number: <Text style={styles.value}>{businessDetails.udyogAadhaarNumber}</Text></Text>

      </View>
      {/* title */}
      <Text style={styles.title}>Your Documents</Text>
      {/* document cards */}
      <View style={styles.grid}>
        {documents.map((doc, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <MaterialIcons name='description' size={28} color='#007BFF'/>
              <Text style={styles.docName}>{doc.name}</Text>
            </View>

            {/* <View style={styles.statusRow}>
              <Text style={[styles.status, getStatusStyle(doc.status)]}>{doc.status}</Text>
            </View> */}

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.status, getStatusStyle(doc.status)]}>{doc.status}</Text>
              {doc.status === 'Verified' && (
              <TouchableOpacity onPress={() => handleViewPress(doc.fileUrl)} style={{ marginLeft: 8 }}>
                <Entypo name='eye' size={22} color='#333' />
              </TouchableOpacity>
          )}
</View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};


// Function to get color based on status
const getStatusStyle = (status: Document['status']) => {
  if (status === 'Verified') return { color: 'green' };
  if (status === 'Pending') return { color: 'orange' };
  return { color: '#999' };
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#0C0C0C',
    minHeight: '100%',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
    marginTop: 5,
    gap: 12,
  },
  tabButton: {
    // backgroundColor: '#0057D9',
    backgroundColor: '#616f97ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  tabText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 15,
    marginTop: 10,
  },
  grid: {
    // flexDirection: 'row',
    flex: 1,
    flexWrap: 'wrap',
    // justifyContent: 'space-between',
  },
  card: {
    width: '100%',
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  docName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    flexShrink: 1,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 32,
  },
  status: {
    fontSize: 13,
    fontWeight: '500',
  },
  eyeIcon: {
    marginLeft: 16,
  },
  box: {
    backgroundColor: '#ffffffee',
    borderRadius: 12,
    padding: 10,
    marginVertical: 10,
    // marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    color: '#333',
    marginBottom: 6,
  },
  value: {
    fontWeight: 'bold',
    color: '#000',
  },
//   aadhaarRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   toggleButton: {
//     fontSize: 13,
//     color: '#2196F3',
//     fontWeight: '600',
//     paddingHorizontal: 10,
//   },
});


export default dashboard;
