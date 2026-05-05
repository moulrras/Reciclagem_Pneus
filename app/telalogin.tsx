import { View, Text, TextInput, TouchableOpacity, StyleSheet,Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function Login() {

  return (
    <View style={styles.container}>
       <Image
        source={require('../assets/images/logo.png')}
        style={styles.logoContainer}
      />
      <Text style={styles.titulo}>Login</Text>
     
      <TextInput placeholder="Seu e-mail" style={styles.input}/>
      <TextInput placeholder="Sua senha" style={styles.input}/>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/home')}>
        <Text style={styles.textoBotao}>ENTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/cadastrousuario')}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#CFE3C1', 
    padding: 30, 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  
  titulo: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#2F6B2F', 
    marginBottom: 20 
  },

  input: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15 
  },

  botao: { 
    backgroundColor: '#3E7D3E', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center' 
  },

  textoBotao: { 
    color: 'white', 
    fontWeight: 'bold'
   },

   logoContainer: {
    borderWidth: 3,
    borderColor: '#2F6B2F',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30, 
    height: 150,
    width: 150,
    
  },

  link: { 
    marginTop: 20, 
    textAlign: 'center', 
    color: '#2F6B2F', 
    textDecorationLine: 'underline' }
});