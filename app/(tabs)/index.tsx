import { StyleSheet, Image, TextInput, Button} from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
   const [nome, atualizaNome] = useState('Escreva seu nome.');
   const [sobrenome, atualizaSobrenome] = useState('Escreva seu sobrenome.');
   const [cpf, atualizaCpf] = useState('Digite seu CPF.');
   const [telefone, atualizaTelefone] = useState('Digite seu telefone.');
   const [email, atualizaEmail] = useState('Escreva seu email.');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba Um</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
         source={require('@/assets/images/icone.png')}
      />
       <TextInput
        style={{
          fontSize:30
        }}
        value={nome}
        onChangeText={atualizaNome}
      />
      <TextInput
        style={{
          fontSize:30
        }}
        value={sobrenome}
        onChangeText={atualizaSobrenome}
      />
      <TextInput
        style={{
          fontSize:30
        }}
        value={cpf}
        onChangeText={atualizaCpf}
        inputMode='numeric'
      />
      <TextInput
        style={{
          fontSize:30
        }}
        value={telefone}
        onChangeText={atualizaTelefone}
        inputMode='numeric'
      />
      <TextInput
        style={{
          fontSize:30
        }}
        value={email}
        onChangeText={atualizaEmail}
        inputMode='email'
      />
      <Button
              title='ENVIAR'
              onPress={() => { alert(nome + ' ' + sobrenome + ' ' + cpf + ' ' + telefone + ' ' + email) }}
            />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
