import Estilos from './styles/Estilos.js';
import { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Alert } from 'react-native';
import { initDB, adicionarPersonagem, listarPersonagens, deletarPersonagem } from './database';
import PersonagemItem from './components/PersonagemItem';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [nome, setNome] = useState('');
  const [classe, setClasse] = useState('');
  const [caracteristica, setCaracteristica] = useState('');
  const [arma, setArma] = useState('');
  const [personagens, setPersonagens] = useState([]);

  async function carregarPersonagens() {
    const lista = await listarPersonagens();
    setPersonagens(lista);
  };

  const prepararApp = async () => {
    await initDB();
    await carregarPersonagens();
  };

  async function handleAdicionar() {
    if (!nome.trim() || !classe.trim() || !caracteristica.trim() || !arma.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    await adicionarPersonagem(nome, classe, caracteristica, arma);
    setNome('');
    setClasse('');
    setCaracteristica('');
    setArma('');
    await carregarPersonagens();
  };

  async function handleDeletar(id) {
    await deletarPersonagem(id);
    await carregarPersonagens();
  };

  useEffect(() => {
    prepararApp();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={Estilos.safeAreaViewContainer}>
        <Text style={Estilos.textoTitulo}>
          Cadastro de Personagens RPG (SQLite)
        </Text>

        <View style={Estilos.camposCadastroContainer}>
          <TextInput
            placeholder="Nome do personagem"
            value={nome}
            onChangeText={setNome}
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="Classe (guerreiro, mago, arqueiro...)"
            value={classe}
            onChangeText={setClasse}
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="Característica (forte, ágil, sábio...)"
            value={caracteristica}
            onChangeText={setCaracteristica}
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="Arma (espada, arco, cajado...)"
            value={arma}
            onChangeText={setArma}
            style={Estilos.campoTexto}
          />

          <Button title="Adicionar" onPress={handleAdicionar} />
        </View>

        <FlatList
          data={personagens}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PersonagemItem
              id={item.id}
              nome={item.nome}
              classe={item.classe}
              caracteristica={item.caracteristica}
              arma={item.arma}
              onDelete={handleDeletar}
            />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
