import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from "react-native";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, setDoc, collection, onSnapshot } from "firebase/firestore";
import { useRouter } from "expo-router";

export default function Home() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [users, setUsers] = useState([]);
  const router = useRouter();

  useEffect(() => onAuthStateChanged(auth, setUser), []);
  useEffect(() => {
    if (!user) return;
    return onSnapshot(collection(db, "users"), s =>
      setUsers(s.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.id !== user.uid))
    );
  }, [user]);

  const register = async () => {
    const r = await createUserWithEmailAndPassword(auth, email, pass);
    await setDoc(doc(db, "users", r.user.uid), { name, phone, email });
  };

  if (!user) return (
    <View style={{ padding: 20, gap: 10 }}>
      <Text style={{ fontSize: 24 }}>Cap Chat</Text>
      <TextInput placeholder="الاسم" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="رقم الموبايل" value={phone} onChangeText={setPhone} style={{ borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="الإيميل" value={email} onChangeText={setEmail} style={{ borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="كلمة السر" value={pass} onChangeText={setPass} secureTextEntry style={{ borderWidth: 1, padding: 10 }} />
      <Button
