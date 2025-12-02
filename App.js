import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function App() {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [operator, setOperator] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const num1 = parseFloat(value1);
    const num2 = parseFloat(value2);

    if (isNaN(num1) || isNaN(num2) || operator === "") {
      setResult("Erreur : valeurs invalides");
      return;
    }

    let res = 0;
    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "*":
        res = num1 * num2;
        break;
      default:
        res = 0;
    }
    setResult(res);
  };

  const clearAll = () => {
    setValue1("");
    setValue2("");
    setOperator("");
    setResult(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP Calculatrice</Text>

      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        keyboardType="numeric"
        value={value1}
        onChangeText={setValue1}
      />

      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        keyboardType="numeric"
        value={value2}
        onChangeText={setValue2}
      />

      <Text style={styles.subtitle}>Choisir une opération :</Text>

      <View style={styles.row}>
        <Pressable
          style={[styles.opButton, operator === "+" && styles.selected]}
          onPress={() => setOperator("+")}
        >
          <Text style={styles.opText}>+</Text>
        </Pressable>

        <Pressable
          style={[styles.opButton, operator === "-" && styles.selected]}
          onPress={() => setOperator("-")}
        >
          <Text style={styles.opText}>-</Text>
        </Pressable>

        <Pressable
          style={[styles.opButton, operator === "*" && styles.selected]}
          onPress={() => setOperator("*")}
        >
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      <Pressable style={styles.calcButton} onPress={calculate}>
        <Text style={styles.calcText}>Calculer</Text>
      </Pressable>

      {result !== null && (
        <Text style={styles.result}>Résultat : {result}</Text>
      )}

      <Pressable style={styles.clearButton} onPress={clearAll}>
        <Text style={styles.clearText}>Clear</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 18,
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: "500",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  opButton: {
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
    width: 60,
    alignItems: "center",
  },
  selected: {
    backgroundColor: "#b3d9ff",
  },
  opText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  calcButton: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  calcText: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
  },
  result: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  clearButton: {
    marginTop: 20,
    backgroundColor: "#ff4444",
    padding: 12,
    borderRadius: 10,
  },
  clearText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});
