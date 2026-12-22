import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { auth, db } from "../firebase";
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "firebase/firestore";
import { useLocalSearchParams } from "expo-router";

export default function Chat() {
  const { id, name } = useLocalSearchParams();
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const chatId = [auth.currentUser.uid, id].sort().join("_");

  useEffect(() => onSnapshot(
    query(collection(db, "chats", chatId, "messages"), orderBy("time")),
    s => setMsgs(s.docs.map(d => ({ id: d.id, ...d.data() })))
  ), []);

  const send = async () => {
    if (!text) return;
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text, from: auth.currentUser.uid, time: serverTimestamp()
    });
    setText("");
  };

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 20 }}>{name}</Text>
      <FlatList data={msgs} keyExtractor={m => m.id} renderItem={({ item }) => (
        <Text style={{ alignSelf: item.from === auth.currentUser.uid ? "flex-end" : "flex-start", backgroundColor: "#ddd", padding: 10, margin: 5, borderRadius: 10 }}>{item.text}</Text>
      )} />
      <TextInput placeholder="اكتب رسالة" value={text} onChangeText={setText} style={{ borderWidth: 1, padding: 10 }} />
      <Button title="إرسال" onPress={send} />
    </View>
  );
}
