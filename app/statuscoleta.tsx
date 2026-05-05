import { useState } from "react";
import { View, Text, FlatList, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { coletas } from "../data/coletasArray"; 
import { CardColeta } from "../components/CardColeta";
import { Coleta } from "../types/coleta";

export default function StatusColeta() {
  const [busca, setBusca] = useState("");
  const termo = busca.trim().toLowerCase();
  const coletasFiltradas = coletas.filter((c) => 
    c.item.toLowerCase().includes(termo)
  );

  return (
    <View style={styles.container}>
      
      <TextInput
        style={styles.input}
        placeholder="Buscar item na lista..."
        value={busca}
        onChangeText={setBusca}/>

    <FlatList
        data={coletasFiltradas}
        keyExtractor={(item: Coleta) => item.id}
        renderItem={({ item }) => <CardColeta coleta={item} />} 
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#CFE3C1", paddingTop: 40 },
  usuario: { marginHorizontal: 16, fontSize: 14, color: "#2F6B2F", fontWeight: 'bold' },
  input: {
    backgroundColor: "#fff",
    margin: 16,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  }
});