import { Text } from "react-native";
import BadgerCard from "./BadgerCard"
import { Button } from "react-native";

function BadgerChatMessage({title, poster, content, created, isPoster, deleting}) {

    const dt = new Date(created);

    return <BadgerCard style={{ marginTop: 16, padding: 8, marginLeft: 8, marginRight: 8 }}>
        <Text style={{fontSize: 28, fontWeight: 600}}>{title}</Text>
        <Text style={{fontSize: 12}}>by {poster} | Posted on {dt.toLocaleDateString()} at {dt.toLocaleTimeString()}</Text>
        <Text></Text>
        <Text>{content}</Text>
        {isPoster && deleting && <Button title="Delete" onPress={deleting} />}
    </BadgerCard>
}

export default BadgerChatMessage;