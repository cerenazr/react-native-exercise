import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  anaEkran: {
    flex: 1,
    marginTop: 40,
    padding: 10,
    backgroundColor: '#f0f0f0'
  },
  anaBaslik: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },
  formKutusu: {
    backgroundColor: 'white',
    padding: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    borderRadius: 3
  },
  kucukBaslik: {
    fontWeight: 'bold',
    marginBottom: 5
  },
  yanYana: {
    flexDirection: 'row',
    marginBottom: 10
  },
  aktifButon: {
    backgroundColor: '#ff69b4', // hotpink
    padding: 8,
    marginRight: 5,
    borderRadius: 3
  },
  pasifButon: {
    backgroundColor: '#ddd',
    padding: 8,
    marginRight: 5,
    borderRadius: 3
  },
  beyazYazi: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  siyahYazi: {
    color: 'black'
  },
  ekleButonu: {
    backgroundColor: '#ff1493', // deeppink
    padding: 10,
    borderRadius: 5,
    marginTop: 5
  },
  bilgiKutusu: {
    backgroundColor: '#ffe4e1', // mistyrose
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ffb6c1', // lightpink
    alignItems: 'center'
  },
  filtreButonu: {
    backgroundColor: '#ffb6c1', // lightpink
    padding: 10,
    marginRight: 5,
    flex: 1,
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1
  },
  listeElemani: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 5
  },
  gorevAdi: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  ustuCizik: {
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'line-through',
    color: 'gray'
  },
  griYazi: {
    color: 'gray',
    marginTop: 5
  },
  butonGrubu: {
    flexDirection: 'row',
    marginTop: 10
  },
  tamamButonu: {
    backgroundColor: '#db7093', // palevioletred
    padding: 8,
    marginRight: 10,
    borderRadius: 3
  },
  silButonu: {
    backgroundColor: '#c71585', // mediumvioletred
    padding: 8,
    borderRadius: 3
  },
  bittiYazisi: {
    color: '#ff1493', // deeppink
    fontWeight: 'bold',
    padding: 8,
    marginRight: 10
  }
});
