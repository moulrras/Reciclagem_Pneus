import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function acompanharColeta() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
      />
    
    <Text style={styles.titulo}>
      Acompanhe sua coleta ou solicite sua coleta.
    </Text>

    <TouchableOpacity onPress={() => router.push('/solicitarcoleta')}
      style={styles.botao}>
        <Text style={styles.textoBotao}>SOLICITAR SUA COLETA</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/statuscoleta')}
      style={styles.botao}>
        <Text style={styles.textoBotao}>VER STATUS DA COLETA</Text>
      </TouchableOpacity>
</View>
  );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CFE3C1',
    alignItems: 'center',
    
  },
  logoContainer: {
    borderWidth: 3,
    borderColor: '#2F6B2F',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30 
  },
  logo: {
    width: 160,
    height: 160,
  },

titulo:{
    color: '#2F6B2F',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
},
textoBotao: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
botao: {
    backgroundColor: '#3E7D3E',
    padding: 15,
    borderRadius: 20,
    marginBottom: 20,
  },
});