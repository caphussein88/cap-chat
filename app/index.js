import{useEffect,useState}from"react";
import{View,Text,TextInput,Button,FlatList,TouchableOpacity,Alert}from"react-native";
import{auth,db}from"../firebase";
import{createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut}from"firebase/auth";
import{doc,setDoc,collection,onSnapshot}from"firebase/firestore";
import{useRouter}from"expo-router";
export default function Home(){
const[user,setUser]=useState(null);
const[email,setEmail]=useState("");
const[pass,setPass]=useState("");
const[name,setName]=useState("");
const[phone,setPhone]=useState("");
const[users,setUsers]=useState([]);
const router=useRouter();
useEffect(()=>onAuthStateChanged(auth,setUser),[]);
useEffect(()=>{if(!user)return;return onSnapshot(collection(db,"users"),s=>setUsers(s.docs.map(d=>({id:d.id,...d.data()}))));},[user]);
const register=async()=>{try{const r=await createUserWithEmailAndPassword(auth,email.trim(),pass);await setDoc(doc(db,"users",r.user.uid),{name,phone,email:email.trim()});}catch(e){Alert.alert("خطأ",e.message);}};
const login=async()=>{try{await signInWithEmailAndPassword(auth,email.trim(),pass);}catch(e){Alert.alert("خطأ",e.message);}};
if(!user)return(<View style={{flex:1,padding:20,justifyContent:"center",gap:10}}>
<Text style={{fontSize:28,fontWeight:"bold",textAlign:"center"}}>Cap Chat</Text>
<TextInput placeholder="الاسم" value={name} onChangeText={setName} style={{borderWidth:1,padding:12,borderRadius:8}}/>
<TextInput placeholder="رقم التليفون" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={{borderWidth:1,padding:12,borderRadius:8}}/>
<TextInput placeholder="الإيميل" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{borderWidth:1,padding:12,borderRadius:8}}/>
<TextInput placeholder="كلمة السر" value={pass} onChangeText={setPass} secureTextEntry style={{borderWidth:1,padding:12,borderRadius:8}}/>
<Button title="سجل الآن" onPress={register}/>
<Button title="تسجيل دخول" onPress={login}/>
</View>);
return(<View style={{flex:1,padding:20}}>
<Text style={{fontSize:24,fontWeight:"bold"}}>المستخدمين</Text>
<FlatList data={users.filter(u=>u.id!==user.uid)} keyExtractor={i=>i.id} renderItem={({item})=>(<TouchableOpacity onPress={()=>router.push({pathname:"/chat",params:{id:item.id,name:item.name||""}})} style={{padding:15,borderBottomWidth:1}}><Text style={{fontSize:18}}>{item.name||item.email}</Text><Text>{item.phone||""}</Text></TouchableOpacity>)}/>
<Button title="تسجيل خروج" onPress={()=>signOut(auth)}/>
</View>);
}
