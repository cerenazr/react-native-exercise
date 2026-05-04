import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import { styles } from './styles'; // Stilleri dışarıdan aldık

export default function App() {
  const [gorevler, setGorevler] = useState([]);
  const [baslik, setBaslik] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [kategori, setKategori] = useState('Okul');
  const [oncelik, setOncelik] = useState('Normal');
  const [filtre, setFiltre] = useState('Tümü');

  const gorevEkle = () => {
    if (baslik === '') {
      Alert.alert('Hata', 'Lütfen başlık girin!');
    } else {
      const yeniGorev = {
        id: Math.random().toString(),
        ad: baslik,
        detay: aciklama,
        kat: kategori,
        onc: oncelik,
        bittiMi: false
      };

      setGorevler([...gorevler, yeniGorev]);
      setBaslik('');
      setAciklama('');
    }
  };

  const sil = (secilenId) => {
    const yeniListe = gorevler.filter(function (item) {
      return item.id !== secilenId;
    });
    setGorevler(yeniListe);
  };

  const tamamla = (secilenId) => {
    const yeniListe = gorevler.map(function (item) {
      if (item.id === secilenId) {
        return { ...item, bittiMi: true };
      } else {
        return item;
      }
    });
    setGorevler(yeniListe);
  };

  let toplam = gorevler.length;
  let bitenSayisi = 0;
  for (let i = 0; i < gorevler.length; i++) {
    if (gorevler[i].bittiMi === true) {
      bitenSayisi = bitenSayisi + 1;
    }
  }
  let aktifSayisi = toplam - bitenSayisi;

  let ekrandaGosterilecekler = [];
  if (filtre === 'Tümü') {
    ekrandaGosterilecekler = gorevler;
  } else if (filtre === 'Aktif') {
    ekrandaGosterilecekler = gorevler.filter(item => item.bittiMi === false);
  } else if (filtre === 'Biten') {
    ekrandaGosterilecekler = gorevler.filter(item => item.bittiMi === true);
  }

  return (
    <View style={styles.anaEkran}>
      <Text style={styles.anaBaslik}>Görev Takip Uygulaması</Text>

      <View style={styles.formKutusu}>
        <TextInput
          style={styles.input}
          placeholder="Görev Adı"
          value={baslik}
          onChangeText={(text) => setBaslik(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Açıklama"
          value={aciklama}
          onChangeText={(text) => setAciklama(text)}
        />

        <Text style={styles.kucukBaslik}>Kategori Seç:</Text>
        <View style={styles.yanYana}>
          <TouchableOpacity style={kategori === 'Okul' ? styles.aktifButon : styles.pasifButon} onPress={() => setKategori('Okul')}>
            <Text style={kategori === 'Okul' ? styles.beyazYazi : styles.siyahYazi}>Okul</Text>
          </TouchableOpacity>
          <TouchableOpacity style={kategori === 'Ev' ? styles.aktifButon : styles.pasifButon} onPress={() => setKategori('Ev')}>
            <Text style={kategori === 'Ev' ? styles.beyazYazi : styles.siyahYazi}>Ev</Text>
          </TouchableOpacity>
          <TouchableOpacity style={kategori === 'İş' ? styles.aktifButon : styles.pasifButon} onPress={() => setKategori('İş')}>
            <Text style={kategori === 'İş' ? styles.beyazYazi : styles.siyahYazi}>İş</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.kucukBaslik}>Öncelik Seç:</Text>
        <View style={styles.yanYana}>
          <TouchableOpacity style={oncelik === 'Az' ? styles.aktifButon : styles.pasifButon} onPress={() => setOncelik('Az')}>
            <Text style={oncelik === 'Az' ? styles.beyazYazi : styles.siyahYazi}>Az</Text>
          </TouchableOpacity>
          <TouchableOpacity style={oncelik === 'Normal' ? styles.aktifButon : styles.pasifButon} onPress={() => setOncelik('Normal')}>
            <Text style={oncelik === 'Normal' ? styles.beyazYazi : styles.siyahYazi}>Normal</Text>
          </TouchableOpacity>
          <TouchableOpacity style={oncelik === 'Acil' ? styles.aktifButon : styles.pasifButon} onPress={() => setOncelik('Acil')}>
            <Text style={oncelik === 'Acil' ? styles.beyazYazi : styles.siyahYazi}>Acil</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.ekleButonu} onPress={gorevEkle}>
          <Text style={styles.beyazYazi}>KAYDET</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bilgiKutusu}>
        <Text>Toplam: {toplam}   |   Aktif: {aktifSayisi}   |   Biten: {bitenSayisi}</Text>
      </View>

      <View style={styles.yanYana}>
        <TouchableOpacity style={styles.filtreButonu} onPress={() => setFiltre('Tümü')}>
          <Text>Tümü</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filtreButonu} onPress={() => setFiltre('Aktif')}>
          <Text>Aktif</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filtreButonu} onPress={() => setFiltre('Biten')}>
          <Text>Bitenler</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={ekrandaGosterilecekler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listeElemani}>
            <Text style={item.bittiMi === true ? styles.ustuCizik : styles.gorevAdi}>{item.ad}</Text>
            <Text>Not: {item.detay}</Text>
            <Text style={styles.griYazi}>Kategori: {item.kat} - Öncelik: {item.onc}</Text>

            <View style={styles.butonGrubu}>
              {item.bittiMi === false ? (
                <TouchableOpacity style={styles.tamamButonu} onPress={() => tamamla(item.id)}>
                  <Text style={styles.beyazYazi}>Tamamla</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.bittiYazisi}>Bitti ✓</Text>
              )}

              <TouchableOpacity style={styles.silButonu} onPress={() => sil(item.id)}>
                <Text style={styles.beyazYazi}>Sil</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
