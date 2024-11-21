import { useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { Alert } from 'react-native';

import CS571 from '@cs571/mobile-client';
import * as SecureStore from 'expo-secure-store';
import BadgerChatroomScreen from './screens/BadgerChatroomScreen';
import BadgerRegisterScreen from './screens/BadgerRegisterScreen';
import BadgerLoginScreen from './screens/BadgerLoginScreen';
import BadgerLogoutScreen from './screens/BadgerLogoutScreen';
import BadgerLandingScreen from './screens/BadgerLandingScreen';
import BadgerConversionScreen from './screens/BadgerConversionScreen';

const ChatDrawer = createDrawerNavigator();

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    const [chatrooms, setChatrooms] = useState([]);
    const [isLoggedOut, setIsLoggedOut] = useState(false);
    const [isGuest, setIsGuest] = useState(false);
    //const [jwtData, setJwtData] = useState({});

    useEffect(() => {
        // hmm... maybe I should load the chatroom names here
        // setChatrooms(["Hello", "World"]); // for example purposes only!
        const chatroomData = async () => {
            try {
                const chatrooms_temp = await fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/chatrooms`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                    },
                });
                const result = await chatrooms_temp.json();
                setChatrooms(result); 
            } catch (error) {
                console.error("Error fetching chatrooms:", error);
            }
        };
        chatroomData();
    }, []);

    function handleLogin(username, pin) {
        // hmm... maybe this is helpful!

        // I should really do a fetch to login first!

        if (!username || !pin) {
            console.error("Username and PIN are required.");
            return;
        }

        const pinRegex = /^\d{7}$/;
        if (!pinRegex.test(pin)) {
            console.error("PIN must be a 7-digit number.");
            return;
        }

        //console.log(username);
        //console.log(pin);

        fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/login`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                "Authorization": `Bearer ${SecureStore.getItemAsync("jwt")}`, // TA solution from office hours wasn't right, so GPT helped with this
            },
            body: JSON.stringify({
                username: username,
                pin: pin,
            }),
        })
            .then(response => {
                if (response.status === 200) {
                    return response.json()
                }
                else if (response.status === 400) {
                    console.error("Invalid username or PIN.");
                    Alert.alert("Invalid username or PIN.");
                    setIsLoggedIn(false);
                }
                else if (response.status === 401) {
                    console.log("That username or pin is incorrect.");
                    Alert.alert("That username or pin is incorrect.");
                    setIsLoggedIn(false);
                }
                else if (response.status === 409) {
                    console.log("That username is already taken.");
                    Alert.alert("That username is already taken.");
                    setIsLoggedIn(false);
                }
                else if (response.status === 413) {
                    console.log("That username is too long.");
                    Alert.alert("That username is too long.");
                    setIsLoggedIn(false);
                } 
            })
            .then(result => {
                //console.log("Login result")
                //console.log(result);
                setIsLoggedIn(true);

                SecureStore.setItemAsync('jwt', result.token); // TA solution from office hours wasn't right, so GPT helped with this

                //console.log("JWT Data: ", jwtData);
            })
            .catch(error => {
                console.error("Error logging in:", error);
            }
        )
    }

    /*
    useEffect(() => {
        console.log("login status changed");
    }, [isLoggedIn]);
    */

    function handleSignup(username, pin) {
        // hmm... maybe this is helpful!
        // I should really do a fetch to register first!

        if (!username || !pin) {
            console.error("Username and PIN are required.");
            return;
        }

        const pinRegex = /^\d{7}$/;
        if (!pinRegex.test(pin)) {
            console.error("PIN must be a 7-digit number.");
            return;
        }

        //console.log(username);
        //console.log(pin);

        fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/register`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                "Authorization": `Bearer ${SecureStore.getItemAsync("jwt")}`,
            },
            body: JSON.stringify({
                username: username,
                pin: pin,
            }),
        })
            .then(response => {
                if (response.status === 200) {
                    return response.json()
                }
                else if (response.status === 400) {
                    console.error("Invalid username or PIN.");
                    Alert.alert("Invalid username or PIN.");
                    setIsRegistering(false);   
                }
                else if (response.status === 401) {
                    console.log("That username or pin is incorrect.");
                    Alert.alert("That username or pin is incorrect.");
                    setIsRegistering(false);
                }
                else if (response.status === 409) {
                    console.log("That username is already taken.");
                    Alert.alert("That username is already taken.");
                    setIsRegistering(false);
                }
                else if (response.status === 413) {
                    console.log("That username is too long.");
                    Alert.alert("That username is too long.");
                    setIsRegistering(false);
                }
            })
            .then(result => {
                console.log("Signup result");
                console.log(result);
                setIsRegistering(false);

                SecureStore.setItemAsync('jwt', result.token); // TA solution from office hours wasn't right, so GPT helped with this

                //console.log("JWT Data: ", jwtData);
            })
            .catch(error => {
                console.error("Error registering:", error);
            }
        )
    }

    function handleGuest() {
        setIsGuest(true);
        setIsLoggedIn(false); // TA showed me why we need to set isLoggedIn to false here
    }

    // Got help with the Logout props passing code from Autopilot
    if (isLoggedIn) {
        return (
            <NavigationContainer>
                <ChatDrawer.Navigator>
                    <ChatDrawer.Screen name="Landing" component={BadgerLandingScreen} />
                    {chatrooms.map(chatroom => (
                        <ChatDrawer.Screen key={chatroom} name={chatroom}>
                            {(props) => <BadgerChatroomScreen name={chatroom} {...props} />}
                        </ChatDrawer.Screen>
                    ))}
                    <ChatDrawer.Screen name="Logout">
                        {(props) => <BadgerLogoutScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                    </ChatDrawer.Screen>
                </ChatDrawer.Navigator>
            </NavigationContainer>
        );
    } else if (isRegistering) {
        return (
            <BadgerRegisterScreen
                handleSignup={handleSignup}
                setIsRegistering={setIsRegistering}
            />
        );
    }
    else if (isGuest) { // Autopilot helped me add a new else if for isGuest, and GPT helped pass down the isGuest prop, was stuck there figuring out how to call isGuest in BadgerChatroomScreen
        return (
            <NavigationContainer>
                <ChatDrawer.Navigator>
                    <ChatDrawer.Screen name="Landing" component={BadgerLandingScreen} />
                    {chatrooms.map(chatroom => (
                        <ChatDrawer.Screen key={chatroom} name={chatroom}>
                            {(props) => <BadgerChatroomScreen name={chatroom} {...props} isGuest={true} />} 
                        </ChatDrawer.Screen>
                    ))}
                    <ChatDrawer.Screen name="Signup"> 
                        {(props) => <BadgerConversionScreen setIsRegistering={setIsRegistering} {...props} />}
                    </ChatDrawer.Screen>
                </ChatDrawer.Navigator>
            </NavigationContainer>
        );
    }
    else {
        return (
            <BadgerLoginScreen
                handleLogin={handleLogin}
                handleGuest={handleGuest}
                setIsRegistering={setIsRegistering}
            />
        );
    }
}
