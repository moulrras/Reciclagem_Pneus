import { View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import { router } from 'expo-router';

export default function cadastroUsuario() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>FAÇA PARTE DA ECOPNEU</Text>

      <Text style={styles.subtitulo}>
        Crie sua conta de usuário para começar.
      </Text>

      <TextInput
        placeholder="Nome completo"
        style={styles.input}
      />

      <TextInput
        placeholder="E-mail"
        style={styles.input}
      />

      <TextInput
        placeholder="Data de nascimento (dd/mm/aaaa)"
        style={styles.input}
      />

      <TextInput
        placeholder="Digite sua senha"
        style={styles.input}
      />

      <TouchableOpacity onPress={() => router.push('/home')}
       style={styles.botao}>
        <Text style={styles.textoBotao}>CADASTRAR-SE</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CFE3C1',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2F6B2F',
    marginTop: 40,
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#4F4F4F',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    fontSize: 16,
  },
  
  botao: {
    backgroundColor: '#3E7D3E',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});