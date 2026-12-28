import { StatusBar } from 'expo-status-bar';
import {useState} from "react";
import {StyleSheet, Modal, Text, TextInput, TouchableOpacity, ScrollView, View, Image } from "react-native";

export default function AuthScreen({
    usernameInput,
    setUsernameInput,
    passwordInput,
    setPasswordInput,
    isSignUp,
    setIsSignUp,
    message,
    setMessage,
    handleCreateAccount,
    handleLogin,
}) {
return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollBox}>
        <View style={styles.titleRow}>
          <Image
            source={require('../assets/tvlogo.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>Couch Log</Text>
        </View>

        <Text style={styles.subtitle}>
          {isSignUp ? "Create Account" : "Log In"}
        </Text>

        {/* Show feedback message if there is one */}
        {message !== "" && <Text style={styles.message}>{message}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={usernameInput}
          onChangeText={setUsernameInput}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={passwordInput}
          onChangeText={setPasswordInput}
          secureTextEntry
        />

        {/* Main Action Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={isSignUp ? handleCreateAccount : handleLogin}
        >
          <Text style={styles.buttonText}>
            {isSignUp ? "Sign Up" : "Log In"}
          </Text>
        </TouchableOpacity>

        {/* Link to switch between log in and sign up */}
        <TouchableOpacity
          onPress={() => {
            setIsSignUp(!isSignUp);
            setMessage("");
          }}
        >
          <Text style={styles.switchText}>
            {isSignUp
              ? "Already have an account? Log in"
              : "Don't have an account? Create one"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
);

}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#FCB7C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBox:{
    flexGlow: 1,
    height: 600,
    width: '100%',
    //backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titleRow:{
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  logo:{
    width: 300,
    height: 280,
    resizeMode: 'contain',
  },
  title:{
    fontFamily: 'AlNile-Bold',
    fontSize: 30,
    fontWeight: 'bold',
    color: '#432B1D',
  },
  subtitle:{
    fontSize: 16,
    marginBottom: 20,
    color: '#6F5849',
  },
  message:{
    fontSize: 14,
    marginBottom: 12,
    color: '#6F5849',
  },
  input:{
    width: 300,
    height: 20,
    backgroundColor: '#fbdfdf',
    borderRadius: 12,
    marginBottom: 10,
    fontSize: 12,
    justifyContent: 'center',
    padding: 12,
    color: '#432B1D',
  },
  button:{
    width: 200,
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    margin: 10,
  },
  actionButton:{
    width: 100,
    backgroundColor:'#ffffff',
    padding: 18,
    borderRadius: 15,
    color: '#432B1D',

  },
  buttonText:{
    color: '#432B1D',
    fontSize: 16,
    fontWeight: 'bold',
  },
  switchText:{
    marginTop: 18,
    color: '#222',
    textDecorationLine: 'underline',
    fontSize: 15,
  },
});