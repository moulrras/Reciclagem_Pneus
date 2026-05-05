import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function telaprincipal() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>BEM–VINDO A ECOPNEU</Text>
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
        />
      </View>
      <Text style={styles.subtitulo}>Pneus sem destino? Nós damos um caminho sustentável!</Text>
      <TouchableOpacity style={styles.botao} onPress={() => router.push('/telalogin')}>
        <Text style={styles.textoBotao}>VAMOS RECICLAR!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#CFE3C1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20 
  },

  titulo: { 
    color: '#2F6B2F',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30 
  },

  logoContainer: {
    borderWidth: 3,
    borderColor: '#2F6B2F',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30 
  },

  logo: {
    width: 120, 
    height: 120 
  },

  subtitulo: { 
    textAlign: 'center',
    color: '#2F6B2F', 
    marginBottom: 40, 
    fontSize: 16
   },

  botao: { 
    backgroundColor: '#3E7D3E', 
    paddingVertical: 15, 
    paddingHorizontal: 40, 
    borderRadius: 10 
  },
  
  textoBotao: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
});