import { StatusBar } from 'expo-status-bar';
import {useState} from "react";
import {StyleSheet, Modal, Text, TextInput, TouchableOpacity, ScrollView, View, Image } from "react-native";
import AuthScreen from "./screens/AuthScreen";
import HomeScreen from './screens/HomeScreen';

export default function App() {
  const[savedUsernames, setSavedUsernames] = useState([]);
  const[savedPasswords, setSavedPasswords] = useState([]);
  //State for what the user is typing right now
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  //State to track which screen to sho
  const [isSignUp, setIsSignUp] = useState(false); //false = log in, true = create account
  const [loggedInUser, setLoggedInUser] = useState(null); //null = not logged in
  const [message, setMessage] = useState(""); //error or success text

  //Runs when the user taps "Create Account"
  function handleCreateAccount(){
    //are either of the boxes empty?
    if(usernameInput ==""|| passwordInput ==""){
      setMessage("Please fill in both fields.");
      return;
    }
    //if this username already in the users list?
    if(savedUsernames.includes(usernameInput)){
      setMessage("That username is already taken!");
      return;
    }
    //Otherwise: save the new account
    setSavedUsernames(savedUsernames.concat(usernameInput));
    setSavedPasswords(savedPasswords.concat(passwordInput));

    setMessage("Accont created! Now log in.");
    setIsSignUp(false);
    setPasswordInput("");
  }

  //Runs when the user taps "Log In"
  function handleLogin(){
    //Find which indes this username is at (return -1 if not found)
    const index = savedUsernames.indexOf(usernameInput);
    
    if(index == -1){
      setMessage("Account not found.");
    }
    // Check if the password at the exact same index as the username
    else if(savedPasswords[index] !== passwordInput){
      setMessage("Username or password is wrong. Try again.");
    }
    else{
      setLoggedInUser(usernameInput);
      setMessage("");
      setUsernameInput("");
      setPasswordInput("");
    }
  }
  // --- Screen 1: Logged-In Screen ---
  if(loggedInUser){
    return(
      <HomeScreen
        loggedInUser={loggedInUser}
        onLogout = {() => setLoggedInUser(null)}
      />
    );
  }

  // --- FIRST SCREEN ---
  return(
    <AuthScreen>
      usernameInput = {usernameInput}
      setUsernameInput = {setUsernameInput}
      passwordInput = {passwordInput}
      setPasswordInput = {setPasswordInput}
      isSignUp = {isSignUp}
      setIsSignUp={setIsSignUp}
      message={message}
      setMessage={setMessage}
      handleCreateAccount={handleCreateAccount}
      handleLogin={handleLogin}
    </AuthScreen>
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

