'use client'
import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Redirect } from 'expo-router';
import { useRouter } from 'expo-router';

const router = useRouter();
const LoginScreen = () => {
    const [aadhaar, setAadhaar] = useState('');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const navigation = useNavigation();

    const handleSendOtp = () => {
        if(aadhaar && phone){
            setOtpSent(true);
        }
        else{
            Alert.alert('Error', 'please fill details')
        }
    };

    const handleVerifyOtp = () => {
        if(otp){
            router.push('/dashboard');
        }
        else{
            Alert.alert('Error', 'Please enter OTP')
        }
    };


    return(
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <TextInput style={styles.input} placeholder='Udyog Aadhaar Number' value={aadhaar} onChangeText={setAadhaar}/>
            <TextInput style={styles.input} placeholder='Phone Number' value={phone} keyboardType='phone-pad' onChangeText={setPhone}/>
            {!otpSent ? (
                <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
                    <Text style={styles.buttonText}>Send OTP</Text>
                </TouchableOpacity>
            ):(
                <>
                <TextInput style={styles.input} placeholder='Enter OTP' value={otp} onChangeText={setOtp} keyboardType='numeric'/>
                <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
                    <Text style={styles.buttonText}>Verify & Login</Text>
                </TouchableOpacity>
                </>
            )}
        </View>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
})