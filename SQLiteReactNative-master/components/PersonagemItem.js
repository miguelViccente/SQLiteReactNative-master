import Estilos from '../styles/Estilos.js';
import { View, Text, TouchableOpacity } from 'react-native';

export default function PersonagemItem({ id, nome, classe, caracteristica, arma, onDelete }) {
  return (
    <View style={Estilos.cardPersonagem}>
      <View style={{ flex: 1 }}>
        <Text style={Estilos.personagemNome}>{nome}</Text>

        <Text style={Estilos.personagemInfo}>Classe: {classe}</Text>
        <Text style={Estilos.personagemInfo}>Característica: {caracteristica}</Text>
        <Text style={Estilos.personagemInfo}>Arma: {arma}</Text>
      </View>

      <TouchableOpacity onPress={() => onDelete(id)}>
        <Text style={Estilos.btnExcluir}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );
}