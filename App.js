import React from "react";
import { View, Text, Image, Linking, StyleSheet, ScrollView, TouchableOpacity, ImageBackground } from "react-native";

export default function App() {
  const student = {
    name: "Maria Camila Zayas",
    bio: "soy camila zayas tengo 22 años y actualmente me encuentro en el octavo semestre de la carrera ingenieria informatica en el instituto universitario de la paz a lo largo de mi formacion academica me eh caracterizado por una persona comprometida y perseverante y con grandes metas profesioanles  me gusta mucho la lectura y el deporte mi mayor reto y proposito es culminar mi carrera y obtener mi titulo universitario ",
    photo: require("./assets/foto.jpeg"), 
    background: require("./assets/fondo.jpeg"),
    songs: [
      { title: "Canción favorita 1", url: " https://youtu.be/zLX_GcXt2pI?si=iLxeOpTKPtxhAzvk" },
      { title: "Canción favorita 2", url: " https://youtu.be/gO8-9OWzPOQ?si=zinjpsVztpyDY2lP"},
    ],
  };

  return (
    <ImageBackground
      source={student.background}
      style={styles.background}
      blurRadius={1} // desenfoque del fondo
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileCard}>
          <Image source={student.photo} style={styles.photo} />
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.bio}>{student.bio}</Text>
        </View>

        <Text style={styles.sectionTitle}> Canciones favoritas</Text>
        {student.songs.map((song, index) => (
          <View key={index} style={styles.songCard}>
            <Text style={styles.songTitle}>{song.title}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => Linking.openURL(song.url)}
            >
              <Text style={styles.buttonText}>Escuchar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  profileCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)", // blanco semi-transparente
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#00fff2ff",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2d3436",
  },
  bio: {
    fontSize: 16,
    textAlign: "center",
    color: "#636e72",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#ffffffff",
  },
  songCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 15,
    padding: 15,
    width: "100%",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#2d3436",
  },
  button: {
    backgroundColor: "#6c5ce7",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
