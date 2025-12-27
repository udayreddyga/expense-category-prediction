import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import axios from "axios";

const API_BASE = "http://localhost:5000"; 
// adb reverse tcp:5000 tcp:5000 is REQUIRED

export default function App() {
  const [text, setText] = useState("");
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const checkCategory = async () => {
    if (!text.trim()) {
      Alert.alert("Error", "Enter expense description");
      return;
    }

    try {
      setLoading(true);
      setPrediction("");

      const response = await axios.post(
        `${API_BASE}/predict`,
        { description: text },
        { timeout: 5000 }
      );

      setPrediction(response.data.category);
    } catch (err) {
      Alert.alert("Backend Error", "Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  const saveCorrection = async (correctedCategory) => {
    try {
      await axios.post(`${API_BASE}/feedback`, {
        description: text,
        predicted: prediction,
        corrected: correctedCategory,
      });

      Alert.alert("Success", "Correction saved");
    } catch (err) {
      Alert.alert("Error", "Failed to save correction");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Checker</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter expense"
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.button} onPress={checkCategory}>
        <Text style={styles.buttonText}>
          {loading ? "Checking..." : "Check Category"}
        </Text>
      </TouchableOpacity>

      {prediction !== "" && (
        <>
          <Text style={styles.result}>Predicted: {prediction}</Text>

          <Text style={styles.subTitle}>Correct Category?</Text>

          <TouchableOpacity onPress={() => saveCorrection("Food")}>
            <Text style={styles.link}>Food</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => saveCorrection("Transport")}>
            <Text style={styles.link}>Transport</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => saveCorrection("Other")}>
            <Text style={styles.link}>Other</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 15,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "green",
    padding: 14,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
  subTitle: {
    marginTop: 15,
    fontSize: 14,
  },
  link: {
    color: "blue",
    marginTop: 8,
    fontSize: 15,
  },
});
