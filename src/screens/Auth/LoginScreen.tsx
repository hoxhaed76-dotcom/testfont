import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const { login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const onLogin = async () => {
    try {
      setBusy(true);
      await login(email.trim(), password);
    } catch (e: any) {
      Alert.alert('Login failed', e?.message ?? String(e));
    } finally {
      setBusy(false);
    }
  };

  const onRegister = async () => {
    try {
      setBusy(true);
      await register(email.trim(), password);
      Alert.alert('Success', 'Account created. You are now logged in.');
    } catch (e: any) {
      Alert.alert('Register failed', e?.message ?? String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LivePulse Login</Text>
      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <TouchableOpacity style={styles.btn} onPress={onLogin} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Login</Text>}
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={onRegister} disabled={busy}>
        <Text style={styles.btnText}>Create account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:24, justifyContent:'center' },
  title: { fontSize:22, fontWeight:'700', textAlign:'center', marginBottom:24 },
  input: { borderWidth:1, borderColor:'#ddd', borderRadius:10, padding:14, marginBottom:12 },
  btn: { backgroundColor:'#3498db', padding:14, borderRadius:10, alignItems:'center', marginTop:4 },
  btnSecondary: { backgroundColor:'#2ecc71', marginTop:10 },
  btnText: { color:'#fff', fontWeight:'700' },
});
