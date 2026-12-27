import { StatusBar } from 'expo-status-bar';
import {useState} from "react";
import {StyleSheet, Modal, Text, TextInput, TouchableOpacity, ScrollView, View, Image } from "react-native";
import {SafeAreaView} from 'react-native-safe-area-context';

export default function App() {
  //State to store saved accounts: { "username": "password" }
  const [users, setUsers] = useState({});
  //State for what the user is typing right now
  const [usernames, setUsernames] = useState("");
  const [passwords, setPasswords] = useState("");
  //State to track which screen to sho
  const [isSignUp, setIsSignUp] = useState(false); //false = log in, true = create account
  const [loggedInUser, setLoggedInUser] = useState(null); //null = not logged in
  const [message, setMessage] = useState(""); //error or success text

  //Runs when the user taps "Create Account"
  const handleCreateAccount = () => {
    if(!usernames || !passwords){
      setMessage("Please fill in both fields.");
      return;
    }
    if (users[usernames]){
      setMessage("That username already exists!");
      return;
    }
    
    //Save the new user and switch to the log in screen
    setUsers({...users, [usernames]: passwords});
    setMessage("Account created! Now log in.");
    setIsSignUp(false);
    setPasswords("");
  }

  //Runs when the user taps "Log In"
  const handleLogin = () =>{
    if(!users[usernames]){
      setMessage("Account not found. Please create an account first.");
      return;
    }
    if(users[usernames]!== passwords){
      setMessage("Try again!");
      return;
    }

    //Success! Save who is logged in
    setLoggedInUser(usernames);
    setMessage("");
    setUsernames("");
    setPasswords("");
  }
  // --- Screen 1: Logged-In Screen ---
  if(loggedInUser){
    return(
      <View style = {styles.container}>
        <View style = {styles.scrollBox}>
          <TouchableOpacity 
            style = {[styles.actionButton, {position: 'absolute', top: -40, right: 13}]}
          >

          </TouchableOpacity>
          <StatusBar style = 'auto' />
        </View>
      </View>
    );
  }

  // --- FIRST SCREEN ---
  return(
    <View style = {styles.container}>
      <ScrollView contentContainerStyle = {styles.container}>
        <View style = {styles.titleRow}>
          <Image source = {require('./assets/tvlogo.png')}
            style = {styles.logo} />
        </View>
        <Text style = {styles.subtitle}>
            {isSignUp? "Create Account" : "Log In"}
        </Text>
        {/*Show feedback message if there is one */}
        {message !== "" && <Text style = {styles.message}>{message}</Text>}
        <TextInput
          style = {styles.input}
          placeholder = "Username"
          value = {usernames}
          onChangeText = {setUsernames}
          autoCapitalize = "none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={passwords}
          onChangeText={setPasswords}
          secureTextEntry
        />
        {/* Main Action Button */}
        <TouchableOpacity 
          style = {styles.button}
          onPress = {isSignUp ? handleCreateAccount : handleLogin}>
          <Text style = {styles.buttonText}>
            {isSignUp ? "Sign Up" : "Log In"}
          </Text>
        </TouchableOpacity>
        {/* Link to switch between log in and sign up */}
        <TouchableOpacity
          onPress = {() =>{
            setIsSignUp(!isSignUp);
            setMessage("");
          }}
        >
          <Text style = {styles.switchText}>
            {isSignUp ? "Already have an account? Log in"
            : "Don't have an account? Create one"}

          </Text>
        </TouchableOpacity>
      </ScrollView>
      <StatusBar style = "auto" />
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
