import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function App() {
  // 1. Estado para capturar datos (State)
  const [incidencia, setIncidencia] = useState('');
  const [ubicacion, setUbicacion] = useState('');

  const enviarReporte = () => {
    if (!incidencia || !ubicacion) {
      Alert.alert("Error", "Por favor llena todos los campos");
      return;
    }
    Alert.alert("Reporte Enviado", `Incidencia: ${incidencia}\nLugar: ${ubicacion}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Reporte Campus</Text>
      
      <Text style={styles.label}>¿Qué sucede?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Proyector no enciende"
        value={incidencia}
        onChangeText={setIncidencia}
      />

      <Text style={styles.label}>¿En dónde?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Salón 302"
        value={ubicacion}
        onChangeText={setUbicacion}
      />

      {/* El componente Button usa Props como 'title' y 'onPress' */}
      <Button title="Registrar Incidencia" onPress={enviarReporte} color="#007AFF" />
    </View>
  );
}

// 2. Estilos (StyleSheet) - Nota el uso de camelCase
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    marginBottom: 20,
  },
});
