// import React, { useState } from 'react';
// import { View, TextInput, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
// import { msmeData } from './msmeData'; // adjust path as needed
// import { AntDesign } from '@expo/vector-icons';

// type SchemeOrLoan = {
//   name: string;
//   description: string;
// };

// type Section = {
//   category: string;
//   schemes?: SchemeOrLoan[];
//   loans?: SchemeOrLoan[];
// };

// export default function SearchScreen() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

//   const toggleExpand = (key: string) => {
//     setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   const matchesQuery = (name: string): boolean =>
//     name.toLowerCase().includes(searchQuery.toLowerCase());

//   return (
//     <ScrollView style={styles.container}>
//       <TextInput
//         placeholder="Search MSME schemes or loans"
//         value={searchQuery}
//         onChangeText={setSearchQuery}
//         style={styles.input}
//         placeholderTextColor="#ccc"
//       />

//       {msmeData.map((section: Section, secIndex: number) => {
//         const filteredSchemes = section.schemes?.filter((scheme) =>
//           searchQuery ? matchesQuery(scheme.name) : true
//         ) || [];

//         const filteredLoans = section.loans?.filter((loan) =>
//           searchQuery ? matchesQuery(loan.name) : true
//         ) || [];

//         if (
//           searchQuery &&
//           filteredSchemes.length === 0 &&
//           filteredLoans.length === 0
//         ) {
//           return null;
//         }

//         return (
//           <View key={secIndex} style={styles.section}>
//             <Text style={styles.sectionTitle}>{section.category}</Text>

//             {filteredSchemes.map((scheme, i) => {
//               const key = `${secIndex}-scheme-${i}`;
//               return (
//                 <View key={key} style={styles.card}>
//                   <View style={styles.cardHeader}>
//                     <Text style={styles.cardTitle}>{scheme.name}</Text>
//                     <TouchableOpacity onPress={() => toggleExpand(key)}>
//                       <AntDesign
//                         name={expanded[key] ? 'minus' : 'plus'}
//                         size={20}
//                         color="#4CAF50"
//                       />
//                     </TouchableOpacity>
//                   </View>
//                   {expanded[key] && (
//                     <Text style={styles.description}>
//                       {scheme.description || 'No description available.'}
//                     </Text>
//                   )}
//                 </View>
//               );
//             })}

//             {filteredLoans.map((loan, i) => {
//               const key = `${secIndex}-loan-${i}`;
//               return (
//                 <View key={key} style={styles.card}>
//                   <View style={styles.cardHeader}>
//                     <Text style={styles.cardTitle}>{loan.name}</Text>
//                     <TouchableOpacity onPress={() => toggleExpand(key)}>
//                       <AntDesign
//                         name={expanded[key] ? 'minus' : 'plus'}
//                         size={20}
//                         color="#4CAF50"
//                       />
//                     </TouchableOpacity>
//                   </View>
//                   {expanded[key] && (
//                     <Text style={styles.description}>
//                       {loan.description || 'No description available.'}
//                     </Text>
//                   )}
//                 </View>
//               );
//             })}
//           </View>
//         );
//       })}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#0C0C0C',
//     padding: 16,
//     flex: 1,
//   },
//   input: {
//     backgroundColor: '#1A1A1A',
//     color: '#fff',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   section: {
//     marginBottom: 24,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#00BFFF',
//     marginBottom: 8,
//   },
//   card: {
//     backgroundColor: '#1E1E1E',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   cardTitle: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   description: {
//     color: '#ccc',
//     marginTop: 6,
//     fontSize: 14,
//   },
// });


import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { msmeData } from './msmeData'; // Adjust the path as needed

type SchemeOrLoan = {
  name: string;
  description?: string;
  source?: string;
};

type Section = {
  category: string;
  schemes?: SchemeOrLoan[];
  loans?: SchemeOrLoan[];
  subSchemes?: SchemeOrLoan[];
};

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const toggleExpand = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const matchesQuery = (name: string): boolean =>
    name.toLowerCase().includes(searchQuery.toLowerCase());

  return (
    <ScrollView style={styles.container}>
      <TextInput
        placeholder="Search MSME schemes, loans, or sub-schemes"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.input}
        placeholderTextColor="#ccc"
      />

      {msmeData.map((section: Section, secIndex: number) => {
        const filteredSchemes = section.schemes?.filter((item) =>
          searchQuery ? matchesQuery(item.name) : true
        ) || [];

        const filteredLoans = section.loans?.filter((item) =>
          searchQuery ? matchesQuery(item.name) : true
        ) || [];

        const filteredSubSchemes = section.subSchemes?.filter((item) =>
          searchQuery ? matchesQuery(item.name) : true
        ) || [];

        const shouldRenderSection =
          filteredSchemes.length > 0 ||
          filteredLoans.length > 0 ||
          filteredSubSchemes.length > 0;

        if (!shouldRenderSection) return null;

        return (
          <View key={secIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.category}</Text>

            {[...filteredSchemes, ...filteredLoans, ...filteredSubSchemes].map(
              (item, i) => {
                const key = `${secIndex}-${item.name}-${i}`;
                return (
                  <View key={key} style={styles.card}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.cardTitle}>{item.name}</Text>
                      <TouchableOpacity onPress={() => toggleExpand(key)}>
                        <AntDesign
                          name={expanded[key] ? 'minus' : 'plus'}
                          size={20}
                          color="#4CAF50"
                        />
                      </TouchableOpacity>
                    </View>
                    {expanded[key] && (
                    <View style={styles.descriptionBox}>
                      <Text style={styles.descriptionTitle}>Purpose:</Text>
                      <Text>
                        {item.description?.split('**Documents Required:**')[1]?.trim() || 'No description Available.'}
                      </Text>

                      <Text style={styles.descriptionTitle}>Document Required:</Text>
                      <Text>
                        {item.description?.split('**Documents Required:**')[1]?.trim() || 'N/A'}
                      </Text>
                      <TouchableOpacity onPress={() => Linking.openURL('')}>
                      <Text style={styles.Source}>🔗 View Source</Text>
                      </TouchableOpacity>


                    </View>
                    )}
                  </View>
                );
              }
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0C0C0C',
    padding: 16,
    flex: 1,
  },
  input: {
    backgroundColor: '#1A1A1A',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00BFFF',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#1E1E1E',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
    flex: 1,
    marginRight: 8,
  },
  descriptionBox: {
  marginTop: 10,
  padding: 10,
  backgroundColor: '#f0f4f8',
  borderRadius: 8,
},

descriptionTitle: {
  fontWeight: 'bold',
  fontSize: 16,
  marginBottom: 2,
  color: '#333',
},

descriptionText: {
  fontSize: 13,
  lineHeight: 20,
  color: '#555',
  marginBottom: 10,
},  
Source: {
  fontSize: 13,
  lineHeight: 20,
  color: '#007BFF',
  fontWeight: 800,
  marginTop: 4,
}
});
