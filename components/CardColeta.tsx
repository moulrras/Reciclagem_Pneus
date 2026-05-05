import { View, Text, StyleSheet } from "react-native";
import { Coleta } from "../types/coleta";

type Props = {
  coleta: Coleta;
};

export function CardColeta({ coleta }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{coleta.item}</Text>
      <Text style={styles.info}>Data: {coleta.data}</Text>
      <Text style={[styles.info, { fontWeight: 'bold' }]}>Status: {coleta.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 10,
    elevation: 2,
  },
  nome: { fontSize: 16, fontWeight: "bold", color: "#2F6B2F" },
  info: { fontSize: 13, color: "#555" },
});