import { Text } from "react-native";
import BadgerCard from "./BadgerCard"
import { Button } from "react-native";

// Replaced props and added new parameters in its place, TA helped slightly
function BadgerChatMessage({title, poster, content, created, isPoster, deleting, id}) {

    const dt = new Date(created);

    //console.log("Is Poster", isPoster);
    //console.log("Poster", poster);
    return <BadgerCard style={{ marginTop: 16, padding: 8, marginLeft: 8, marginRight: 8 }}>
        <Text style={{fontSize: 28, fontWeight: 600}}>{title}</Text>
        <Text style={{fontSize: 12}}>by {poster} | Posted on {dt.toLocaleDateString()} at {dt.toLocaleTimeString()}</Text>
        <Text></Text>
        <Text>{content}</Text>
        {(isPoster === poster) && <Button title="Delete" onPress={() => deleting(id)} />}
    </BadgerCard>
}

export default BadgerChatMessage;