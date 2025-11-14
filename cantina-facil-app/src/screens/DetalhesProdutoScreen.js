import React, { useState } from "react";
import { 
  View, Text, Image, StyleSheet, ScrollView, TouchableOpacity 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../components/CartContext";

export default function DetalhesProdutoScreen({ route, navigation }) {
  const { produto } = route.params;
  const { addItem } = useCart();
  const [quantidade, setQuantidade] = useState(1);

  const precoUnit = Number(produto.preco) || 0;
  const subtotal = precoUnit * quantidade;

  function aumentarQtd() {
    setQuantidade((q) => Math.min(99, q + 1));
  }

  function diminuirQtd() {
    setQuantidade((q) => Math.max(1, q - 1));
  }

  function adicionarAoCarrinho() {
    addItem(produto, quantidade);
    setQuantidade(1);
    // se quiser voltar para o carrinho:
    // navigation.navigate("Carrinho");
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Image source={{ uri: produto.imagemUrl }} style={styles.img} />

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        <Text style={styles.nome}>{produto.nome}</Text>

        <Text style={styles.label}>Descrição:</Text>
        <Text style={styles.descricao}>{produto.descricao}</Text>

        <Text style={styles.preco}>
          R$ {Number(produto.preco).toFixed(2).replace(".", ",")}
        </Text>

        <View style={styles.actionContainer}>
          <View style={styles.qtdContainer}>
            <TouchableOpacity onPress={diminuirQtd} style={styles.qtdBtn}>
              <Ionicons name="remove" size={20} color="#333" />
            </TouchableOpacity>

            <Text style={styles.qtdTexto}>{quantidade}</Text>

            <TouchableOpacity onPress={aumentarQtd} style={styles.qtdBtn}>
              <Ionicons name="add" size={20} color="#333" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btn} onPress={adicionarAoCarrinho}>
            <Text style={styles.btnText}>
              Adicionar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  img: { width: "100%", height: 200, backgroundColor: "#eee" },
  backBtn: { 
    position: "absolute", 
    top: 20, 
    left: 16, 
    backgroundColor: "#fff", 
    borderRadius: 20, 
    padding: 6 
  },
  nome: { fontSize: 20, fontWeight: "bold", marginBottom: 12, color: "#111" },
  label: { fontSize: 14, fontWeight: "600", marginTop: 8, color: "#111" },
  descricao: { fontSize: 14, color: "#555", marginTop: 4 },
  preco: { marginTop: 16, fontSize: 18, fontWeight: "bold", color: "#111" },

  actionContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },

  qtdContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 10,
    paddingHorizontal: 8,
    height: 50,
  },
  qtdBtn: {
    padding: 10,
  },
  qtdTexto: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 6,
  },

  btn: { 
    flex: 1,
    backgroundColor: "#FF8C00", 
    padding: 14, 
    borderRadius: 10, 
    alignItems: "center",
    justifyContent: "center"
  },
  btnText: { 
    fontWeight: "800", 
    color: "#fff", 
    fontSize: 16 
  },
});
