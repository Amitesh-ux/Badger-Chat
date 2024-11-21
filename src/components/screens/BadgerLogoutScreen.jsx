import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import * as SecureStore from 'expo-secure-store';
import BadgerLoginScreen from "./BadgerLoginScreen";

function BadgerLogoutScreen(props) {

    const logout = () => {

        SecureStore.deleteItemAsync('jwt').then(() => {
            // Need to flip the switch to get the app to re-render according to Piazza
            props.setIsLoggedIn(false);
        })
        .catch(error => {
            console.error("Error logging out:", error);
        });
        
    }

    return <View style={styles.container}>
        <Text style={{fontSize: 24, marginTop: -100}}>Are you sure you're done?</Text>
        <Text>Come back soon!</Text>
        <Text/>
        <Button title="Logout" color="darkred" onPress={() => { 
            logout(); 
            Alert.alert("You have been logged out.") }}/>

    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        height: 40,
        width: "50%",
        margin: 12,
        borderWidth: 1,
        padding: 10,
    }
});

export default BadgerLogoutScreen;