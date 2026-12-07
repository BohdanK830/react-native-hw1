import { Text, View, StyleSheet, Button, Image, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRPNERyNJPK1f8pVnJPFjBOskuIlAxDINf8Jvm8pOJ7w&s=10" }} style={styles.avatar} />
      </View>
      <View style={styles.name}>
        <Text style={styles.textName}>Lucas</Text>
        <Text style={styles.textJob}>Kindergarten Teacher</Text>
      </View>
      <View style={styles.about}>
        <Text style={styles.textAbout}>Lucas is a dedicated kindergarten teacher and hunter living in a small Danish town, fighting to prove his innocence.</Text>
      </View>
      <View style={styles.button}>
        <Button title="Support" color="#007AFA" onPress={() => console.log("Support button pressed!")}/>
      </View>
      <View>
        <TouchableOpacity style={styles.buttonTouch} onPress={() => console.log("Stand with Lucas pressed!")}>
          <Text style={styles.buttonTouchText}>Stand with Lucas</Text>
        </TouchableOpacity>
      </View>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#141413",
    paddingHorizontal: 28,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 22,
    borderWidth: 2,
    borderColor: "#D97706",
    overflow: "hidden",
  },
  name: {
    alignItems: "center",
    marginBottom: 14,
  },
  about: {
    backgroundColor: "#1F1E1C",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#33312E",
  },
  button: {
    backgroundColor: "#262421",
    paddingVertical: 4,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D97706",
  },
  textName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#F5F2EB",
    letterSpacing: 0.5,
  },
  textJob: {
    fontSize: 15,
    color: "#D97706",
    fontWeight: "600",
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  textAbout: {
    fontSize: 15,
    textAlign: "center",
    color: "#C2BDB4",
    lineHeight: 22,
  },
  buttonTouch: {
    backgroundColor: "#D97706",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 40,
    shadowColor: "#D97706",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonTouchText: {
    color: "#141413",
    fontSize: 16,
    fontWeight: "700",
  },
});