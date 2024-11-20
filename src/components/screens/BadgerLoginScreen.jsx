import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native";

function BadgerLoginScreen(props) {

    const [username, setUsername] = useState("");
    const [pin, setPin] = useState("");

    return <View style={styles.container}>
        <Text style={{ fontSize: 36 }}>BadgerChat Login</Text>
        
        <TextInput
            style={{ height: 40, width: 300, borderColor: 'gray', borderWidth: 1 }}
            placeholder="Username"
            autoCapitalize="none"
            onChangeText={(text) => setUsername(text)}
            value={username}
        />
        <TextInput
            style={{ height: 40,width: 300, borderColor: 'gray', borderWidth: 1 }}
            placeholder="PIN"
            keyboardType="number-pad"
            // Need to mask all digits as stars
            secureTextEntry={true}
            onChangeText={(text) => setPin(text)}
            value={pin}
        />

        <Button color="green" title="Login" onPress={() => props.handleLogin(username, pin)} />
        <Text>New here ?</Text>
        <Button color="grey" title="Signup" onPress={() => props.setIsRegistering(true)} />
        <Button color="red" title="Continue as Guest" onPress={() => props.handleGuest()} />
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    }
});

export default BadgerLoginScreen;