import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

export default function ExemploFlatList3() {
  const listaProdutos: Produto[] = [
    { nome: "Água Cristal", preco: 3.5 },
    { nome: "Coca Cola 2L", preco: 14.99 },
    { nome: "Batatinha Chips 140g", preco: 7.9 },
    { nome: "Trento Bites", preco: 8.9 },
    { nome: "Tomate KG", preco: 21.9 },
  ];

  function adicionarProduto() {
    const produto: Produto = {
      nome: 'Abacaxi',
      preco: 6.49

    }

    setNovaLista((anterior) => [...anterior, produto])

  }

  function removerUltimo() {

    const ultimo = novaLista[novaLista.length - 1]


    const listaSemUltimo = novaLista.filter((item) => item !== ultimo)

    setNovaLista(listaSemUltimo)

  }

  function removerProduto(prod: Produto){

    const lista = novaLista.filter((item) => item !== prod)

    setNovaLista(lista)

  }

  const [novaLista, setNovaLista] = useState<Produto[]>(listaProdutos);

  return (
    <FlatList
      style={styles.lista}
      data={novaLista}
      renderItem={(item) => {
        return (
          <View style={styles.card}>
            <View>
            <Text style={styles.texto}>Nome: {item.item.nome}</Text>
            <Text style={styles.texto}> Preço: {item.item.preco.toFixed(2)}</Text>
            </View>
            <View style={{ justifyContent: 'center'}}>
              <Button
              title="Lixeirinha"
              color={'red'}
              onPress={() => {removerProduto(item.item)}}/>
            </View>

          </View>
        );
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>Lista de Produtos</Text>
            <Button
              title="Adicionar"
              onPress={adicionarProduto}
            />
            <Button
              title="Remover o último"
              color={'rede'}
              onPress={removerUltimo}
            />
          </View>

        );
      }}
      ListFooterComponent={() => {
        return <Text>{novaLista.length} produto(s)</Text>;
      }}
      ItemSeparatorComponent={() => {
        return <View style={styles.separador}></View>;
      }}
      ListEmptyComponent={() => {
        return (
          <Text
            style={styles.texto}>
            A lista está vazia, não tá vendo?
          </Text>
        )
      }
      }
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    height: 100,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  texto: {
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    color: "#130074",
  },
  separador: {
    borderWidth: 2,
    borderColor: "red",
    margin: 5,
  },
});
