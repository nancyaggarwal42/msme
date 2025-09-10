import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5, MaterialIcons, Ionicons, Entypo } from '@expo/vector-icons';
import { useRouter, usePathname, Link } from 'expo-router';

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  // Optional: hide on specific routes like login
  if (pathname === '/login') return null;

  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.iconBox} onPress={() => router.push('/dashboard' as any)}>
        <FontAwesome5 name="user-circle" size={26} color="#4CAF50" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBox} onPress={() => router.push('/updates')}>
        <MaterialIcons name="update" size={26} color="#2196F3" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBox} onPress={() => router.push('/search')}>
        <Ionicons name="search" size={26} color="#FF9800" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBox} onPress={() => router.push('/impact')}>
        <Entypo name="leaf" size={26} color="#8BC34A" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1A1A1A',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  iconBox: {
    padding: 10,
  },
});
