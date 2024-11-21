import { StyleSheet, Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { Button, Modal } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import * as SecureStore from 'expo-secure-store';
import BadgerChatMessage from "../helper/BadgerChatMessage";

function BadgerChatroomScreen(props) {

    const [messages, setMessages] = useState([]);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/messages?chatroom=${props.name}`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                "Authorization": `Bearer ${props.jwtData}`
            },
        })
            .then(response => response.json())
            .then(result => {
                //console.log(result);
                setMessages(result.messages);
            })
            .catch(error => {
                console.error("Error fetching messages:", error);
            });
    }, [props.name]);

    const addPost = () => {
        SecureStore.getItemAsync('jwt').then(jwtData => { // GPT helped with the get item async
            fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/messages?chatroom=${props.name}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                    "Authorization": `Bearer ${jwtData}`
                },
                body: JSON.stringify({
                    chatroom: props.name,
                    title: title,
                    content: content
                })
            })
                .then(response => {
                    if (response.status !== 200) {
                        throw new Error("Failed to add message");
                    }
                    return response.json();
                })
                .then(result => {

                    fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/messages?chatroom=${props.name}`, { // TA gave idea of fetching messages again
                        method: "GET",
                        headers: {
                            'Content-Type': 'application/json',
                            "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                            "Authorization": `Bearer ${jwtData}`
                        },
                    } )
                    .then(response => response.json())
                    .then(result => {
                        setMessages(result.messages);
                        setModalVisible(false);
                    })
                    .catch(error => {
                        console.error("Error fetching messages:", error);
                    });

                    /*
                    const newMessage = {
                        id: result.id, // Assuming response includes the id
                        title: title,
                        content: content,
                    };
                    setMessages(prevMessages => [...prevMessages, newMessage]); // GPT helped with above lines from const newMessage
                    setModalVisible(false);
                    */
                })
                .catch(error => {
                    console.error("Error adding message:", error);
                });
        }).catch(error => {
            console.error("Error retrieving JWT from SecureStore:", error);
        });
    };
    
    const [currentUser, setCurrentUser] = useState("");

    useEffect(() => {
        SecureStore.getItemAsync('jwt').then(jwtData => {
            fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/whoami`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                    "Authorization": `Bearer ${jwtData}`
                }
            })
                .then(response => response.json())
                .then(result => {
                    //console.log(result);
                    setCurrentUser(result.user.username);
                })
                .catch(error => {
                    console.error("Error fetching current user:", error);
                });
        }).catch(error => {
            console.error("Error retrieving JWT from SecureStore:", error);
        });
    }, []);

    const deletePost = (id) => {
        SecureStore.getItemAsync('jwt').then(jwtData => {
            fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/messages?id=${id}`, {
                method: "DELETE",
                headers: {
                    'Content-Type': 'application/json',
                    "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                    "Authorization": `Bearer ${jwtData}`
                }
            })
                .then(response => {
                    console.log(response.status);
                    if (response.status !== 200) {
                        throw new Error("Failed to delete message");
                    }
                    return response.json();
                }
                )
                .then(result => {
                    //setMessages(prevMessages => prevMessages.filter(message => message.id !== id)); 
                    fetch(`https://cs571api.cs.wisc.edu/rest/f24/hw9/messages?chatroom=${props.name}`, { // TA gave idea of fetching messages again
                        method: "GET",
                        headers: {
                            'Content-Type': 'application/json',
                            "X-CS571-ID": "bid_820552ba87961c4cd7272b7d536a00dfc01ab53350000fa3591c43a2b07b34e7",
                            "Authorization": `Bearer ${jwtData}`
                        },
                    })
                        .then(response => response.json())
                        .then(result => {
                            setMessages(result.messages);
                        })
                        .catch(error => {
                            console.error("Error fetching messages:", error);
                        });
                }
                )
                .catch(error => {
                    console.error("Error deleting message:", error);
                }
                );
        })
    }

    /*
    <View style={{ flex: 1 }}>
            {messages.length === 0 ? (
                <Text>No messages to display</Text>
            ) : (
                <FlatList
                    data={messages}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => <BadgerChatMessage {...item} />}
                />
            )}

            <Button title="Add Post" onPress={() => setModalVisible(true)}/>
    */

            /*
            <View style={{ flex: 1 }}>
            {messages.length === 0 ? (
                <Text>No messages to display</Text>
            ) : (
                <FlatList
                    data={messages}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => {
                        //console.log("Current item:", item); // Log the item to the console
                        //console.log("Current user:", currentUser); // Log the current user to the console
                        //console.log(item.poster);
                        return <BadgerChatMessage {...item} />//isPoster={item.poster === currentUser} deleting={() => deletePost(item.id)} />
                    }}
                />
            )
            }
            */

            // TA from office hours helped with passing props to BadgerChatMessage
    return (
        
        <View style={{ flex: 1 }}>
            {messages.length === 0 ? (
                <Text>No messages to display</Text>
            ) : (
                <FlatList
                    data={messages}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => {
                        //console.log("Current item:", item); // Log the item to the console
                        //console.log("Current user:", currentUser); // Log the current user to the console
                        //console.log(item.poster);
                        return <BadgerChatMessage {...item} deleting={deletePost} isPoster={currentUser} />
                    }}
                />
            )
            }

            {/* Check if user is guest */}
            <Button title="Add Post" onPress={() => setModalVisible(true)} disabled={props.isGuest} />
            


            {/* GPT helped little with Modal defining */}
            <Modal
                visible={modalVisible}
                onDismiss={() => setModalVisible(false)}
                /*contentContainerStyle={{
                    backgroundColor: 'white',
                    padding: 20,
                    margin: 20,
                    borderRadius: 10
                }}
                    TA said to remove this
                    */
            >
                <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                    <Text>Title:</Text>
                    <TextInput
                        style={{ height: 40, width: 300, borderColor: 'gray', borderWidth: 1 }}
                        onChangeText={text => setTitle(text)}
                        value={title}
                    />
                    <Text>Content:</Text>
                    <TextInput
                        style={{ height: 40, width: 300, borderColor: 'gray', borderWidth: 1 }}
                        onChangeText={text => setContent(text)}
                        value={content}
                    />
                    <Button title="Post" onPress={addPost} />
                    <Button title="Cancel" onPress={() => setModalVisible(false)} />
                </View>
            </Modal>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    }
});

export default BadgerChatroomScreen;