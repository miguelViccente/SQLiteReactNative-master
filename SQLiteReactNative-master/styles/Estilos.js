import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  cardPersonagem: {
    backgroundColor: '#e8ddb5',
    padding: 14,
    borderRadius: 10,
    marginVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 2,
    borderColor: '#8b6b34',
  },

  personagemNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3b2f1c',
    marginBottom: 4,
  },

  personagemInfo: {
    fontSize: 14,
    color: '#4d3b22',
    marginBottom: 2,
  },

  btnExcluir: {
    color: '#8b0000',
    fontWeight: 'bold',
    marginLeft: 10,
    marginTop: 5,
  },

  safeAreaViewContainer: { 
    flex: 1,
    backgroundColor: '#fff',
    padding: 20 
  },

  textoTitulo:  { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },

  camposCadastroContainer: { 
    marginBottom: 20 
  },

  campoTexto: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
});
