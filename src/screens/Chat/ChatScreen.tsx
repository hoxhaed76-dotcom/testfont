import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

type Msg = { id:string; text:string; me?:boolean };

export default function ChatScreen(){
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [text, setText] = useState('');
  // renditje: i vjetri -> i riu (në fund), pa inverted
  const [msgs, setMsgs] = useState<Msg[]>([{ id:'1', text:'Welcome to Chat 👋' }]);

  const send = () => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { id: Date.now().toString(), text, me:true }]);
    setText('');
  };

  // lartësia efektive e composer-it + distance nga tab bar
  const TAB = 64 + 12;
  const composerH = 56;
  const spacer = composerH + TAB + insets.bottom + 12;

  return (
    <KeyboardAvoidingView style={{flex:1, backgroundColor: colors.background}} behavior={Platform.OS==='ios'?'padding':undefined}>
      <FlatList
        data={msgs}
        keyExtractor={i=>i.id}
        contentContainerStyle={{ padding:16, paddingBottom: spacer, flexGrow:1 }}
        renderItem={({item})=>(
          <View style={{
            alignSelf: item.me ? 'flex-end':'flex-start',
            backgroundColor: item.me ? colors.primary : colors.card,
            borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 10,
          }}>
            <Text style={{ color: item.me ? '#fff' : colors.text }}>{item.text}</Text>
          </View>
        )}
      />

      {/* Composer */}
      <View style={{
        position:'absolute', left:12, right:12, bottom: insets.bottom + TAB, height: composerH,
        flexDirection:'row', alignItems:'center', gap:8, paddingHorizontal:12,
        borderRadius:16, backgroundColor: colors.card, borderWidth:1, borderColor: colors.border
      }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a message…"
          placeholderTextColor={colors.subtle}
          style={{ flex:1, color: colors.text, paddingHorizontal:6 }}
          returnKeyType="send"
          onSubmitEditing={send}
        />
        <Pressable onPress={send} style={{ backgroundColor: colors.primary, paddingHorizontal:16, paddingVertical:10, borderRadius:12 }}>
          <Text style={{ color:'#fff', fontWeight:'700' }}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
