import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, Modal } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../context/ThemeContext';
import { useContacts, Contact } from '../../context/ContactsContext';

export default function ContactsScreen(){
  const { colors } = useTheme();
  const { contacts, add, update, remove, toggleFav } = useContacts();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<Contact>>({ name:'', phone:'' });
  const [editId, setEditId] = useState<string|null>(null);

  const filtered = useMemo(()=>contacts.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) || (c.phone||'').includes(q)
  ),[contacts,q]);

  const startAdd = ()=>{ setForm({ name:'', phone:'' }); setEditId(null); setOpen(true); };
  const startEdit = (c:Contact)=>{ setForm(c); setEditId(c.id); setOpen(true); };

  const submit = async ()=>{
    if(!form.name?.trim()) return;
    if(editId) await update(editId, { name: form.name!.trim(), phone: form.phone?.trim() });
    else await add({ name: form.name!.trim(), phone: form.phone?.trim(), favorite:false, note:'' } as any);
    setOpen(false);
  };

  const Item = ({ item }: { item: Contact })=>(
    <Pressable onLongPress={()=>startEdit(item)} style={{
      padding:14, borderRadius:14, marginBottom:10,
      backgroundColor: colors.card, borderWidth:1, borderColor: colors.border, flexDirection:'row', alignItems:'center', gap:12
    }}>
      <View style={{ width:42, height:42, borderRadius:21, backgroundColor:'#1f2937', alignItems:'center', justifyContent:'center' }}>
        <Text style={{ color:'#fff', fontWeight:'800' }}>{item.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={{ flex:1 }}>
        <Text style={{ color: colors.text, fontWeight:'700' }}>{item.name}</Text>
        {!!item.phone && <Text style={{ color: colors.subtle, marginTop:2 }}>{item.phone}</Text>}
      </View>
      <Pressable onPress={()=>toggleFav(item.id)} style={{ padding:6 }}>
        <Ionicons name={item.favorite?'star':'star-outline'} size={20} color={item.favorite ? '#fbbf24' : colors.subtle} />
      </Pressable>
      <Pressable onPress={()=>remove(item.id)} style={{ padding:6 }}>
        <Ionicons name="trash" size={20} color="#ef4444" />
      </Pressable>
    </Pressable>
  );

  return (
    <View style={{ flex:1, backgroundColor: colors.background, padding:16 }}>
      <View style={{ flexDirection:'row', gap:8, marginBottom:12 }}>
        <View style={{ flex:1, backgroundColor: colors.card, borderRadius:12, borderWidth:1, borderColor: colors.border, flexDirection:'row', alignItems:'center', paddingHorizontal:10 }}>
          <Ionicons name="search" size={18} color={colors.subtle} />
          <TextInput
            value={q} onChangeText={setQ} placeholder="Search contacts…" placeholderTextColor={colors.subtle}
            style={{ flex:1, color: colors.text, paddingVertical:10 }}
          />
        </View>
        <Pressable onPress={startAdd} style={{ paddingHorizontal:14, borderRadius:12, backgroundColor:'#7C3AED', justifyContent:'center' }}>
          <Text style={{ color:'#fff', fontWeight:'800' }}>+</Text>
        </Pressable>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i=>i.id}
        renderItem={Item}
        ListEmptyComponent={<Text style={{ color: colors.subtle, textAlign:'center', marginTop:40 }}>No contacts yet</Text>}
      />

      <Modal visible={open} transparent animationType="fade" onRequestClose={()=>setOpen(false)}>
        <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.5)', justifyContent:'center', padding:20 }}>
          <View style={{ backgroundColor: colors.card, borderRadius:16, padding:16, borderWidth:1, borderColor: colors.border }}>
            <Text style={{ color: colors.text, fontWeight:'800', fontSize:16, marginBottom:10 }}>{editId?'Edit':'New'} contact</Text>
            <TextInput
              value={form.name||''} onChangeText={(v)=>setForm(f=>({...f,name:v}))}
              placeholder="Name" placeholderTextColor={colors.subtle}
              style={{ color: colors.text, backgroundColor: colors.background, borderRadius:10, paddingHorizontal:12, paddingVertical:10, marginBottom:8 }}
            />
            <TextInput
              value={form.phone||''} onChangeText={(v)=>setForm(f=>({...f,phone:v}))}
              placeholder="Phone" placeholderTextColor={colors.subtle} keyboardType="phone-pad"
              style={{ color: colors.text, backgroundColor: colors.background, borderRadius:10, paddingHorizontal:12, paddingVertical:10 }}
            />
            <View style={{ flexDirection:'row', justifyContent:'flex-end', gap:10, marginTop:12 }}>
              <Pressable onPress={()=>setOpen(false)} style={{ paddingHorizontal:16, paddingVertical:10, borderRadius:10, backgroundColor:'rgba(255,255,255,0.06)' }}>
                <Text style={{ color: colors.text }}>Cancel</Text>
              </Pressable>
              <Pressable onPress={submit} style={{ paddingHorizontal:16, paddingVertical:10, borderRadius:10, backgroundColor:'#7C3AED' }}>
                <Text style={{ color:'#fff', fontWeight:'800' }}>{editId?'Save':'Add'}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
