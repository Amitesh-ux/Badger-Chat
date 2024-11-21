import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native";
import React, { useState } from "react";

function BadgerRegisterScreen(props) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    return <View style={styles.container}>
        <Text style={{ fontSize: 36 }}>Join BadgerChat!</Text>
        
        <TextInput
            style={{ height: 40, width: 300, borderColor: 'gray', borderWidth: 1 }}
            placeholder="Username"
            autoCapitalize="none"
            onChangeText={(text) => setUsername(text)}
            value={username}
        />

        <TextInput
            style={{ height: 40, width: 300, borderColor: 'gray', borderWidth: 1 }}
            placeholder="Password"
            keyboardType="number-pad"
            secureTextEntry={true}
            onChangeText={(text) => setPassword(text)}
            value={password}
        />

        <Button color="crimson" title="Signup" onPress={() => props.handleSignup(username, password)} />
        <Button color="grey" title="Nevermind!" onPress={() => props.setIsRegistering(false)} />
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

export default BadgerRegisterScreen;