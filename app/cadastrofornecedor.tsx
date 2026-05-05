import { View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import { router } from 'expo-router';

export default function cadastroFornecedor() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>Cadastro de Fornecedor</Text>
      
      <Text style={styles.subtitulo}>
        Preencha os dados da sua borracharia ou mecânica.
      </Text>

      <TextInput 
        placeholder="Nome do estabelecimento" 
        style={styles.input}
      />

      <TextInput 
        placeholder="CNPJ" 
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput 
        placeholder="E-mail" 
        style={styles.input}
      />

      <TextInput 
        placeholder="Endereço completo" 
        style={styles.input}
      />

      <TextInput 
        placeholder="Telefone de contato" 
        style={styles.input}
      />

      <TouchableOpacity onPress={() => router.push('/home')}
      style={styles.botao}>
        <Text style={styles.textoBotao}>CADASTRAR</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bee1a4',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2F6B2F',
    marginTop: 40,
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#ff3131',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#ffffff',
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
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});