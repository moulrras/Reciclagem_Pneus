import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

export default function SolicitarColeta() {
  const [item, setItem] = useState('');
  const [dataColeta, setDataColeta] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Solicitar Nova Coleta</Text>

      <Text style={styles.label}>Item para coleta:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: pneu aro 15"
      />

      <Text style={styles.label}>Data da coleta:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 12/05/2026"
      />

      <TouchableOpacity onPress={()=> router.push('/statuscoleta')}
      style={styles.botao} > 
        <Text style={styles.botaoTexto}>Confirmar Solicitação</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoCancelar} onPress={() => router.back()}>
        <Text style={styles.cancelarTexto}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CFE3C1',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2F6B2F',
    marginBottom: 30,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    color: '#2F6B2F',
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2F6B2F',
  },
  botao: {
    backgroundColor: '#2F6B2F',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    marginTop: 15,
    alignItems: 'center',
  },
  cancelarTexto: {
    color: '#666',
    fontSize: 16,
  },
});