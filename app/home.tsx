import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { router } from 'expo-router';
export default function Home() {
  return (
    <View style={styles.container}>

      <Text style={styles.boasvindas}>
        Olá, Usuário
      </Text>

      <Text style={styles.boasvindas}>
        Bem-vindo a EcoPneu
      </Text>

      <TouchableOpacity onPress={() => router.push('/cadastrofornecedor')}
      style={styles.botaoFornecedor}>
        <Text style={styles.textoBotaoFornecedor}>
          Participe como fornecedor
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/cadastroempresa')}
      style={styles.botaoEmpresa}>
        <Text style={styles.textoBotaoEmpresa}>
          Participe como empresa
        </Text>
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
        />
      </View>

      <View>
        <Text style={styles.tituloInfo}>
          Informações Úteis
        </Text>

        <Text style={styles.itemInfo}>Ciclo do pneu</Text>
        <TouchableOpacity onPress={() => router.push('/acompanharcoleta')}>
          <Text style={styles.itemInfo}>Acompanhar coleta</Text>
        </TouchableOpacity>
        <Text style={styles.itemInfo}>Saiba mais</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CFE3C1',
    padding: 20,
  },
boasvindas: {
    fontSize: 24,
    fontWeight: 'bold',
    alignItems: 'center',
    textAlign: 'center',
  },
  botaoFornecedor: {
    backgroundColor: '#A8C79A',
    padding: 15,
    borderRadius: 20,
    marginTop: 30,
    marginBottom: 10,
  },
  textoBotaoFornecedor: {
    textAlign: 'center',
    fontWeight: '500',
  },
  botaoEmpresa: {
    backgroundColor: '#3E7D3E',
    padding: 15,
    borderRadius: 20,
    marginBottom: 20,
  },
  textoBotaoEmpresa: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '500',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    alignItems: 'center',
    width: 80,
    height: 80,
  },
  tituloInfo: {
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    fontSize: 20
  },
  itemInfo: {
    marginVertical: 2,
    textAlign: 'center',
  },
});