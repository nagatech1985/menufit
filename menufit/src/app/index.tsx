
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function HomeScreen() {
  const [contador, setContador] = useState(0);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu Cardápio</Text>
        <Text style={styles.subtitle}>
          Organize suas refeições e horários.
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Hoje</Text>

        <Text style={styles.message}>
          Você ainda não cadastrou suas refeições.
        </Text>

        <Pressable
          style={styles.button}
            onPress={() => setContador(contador + 1)}
        >
        
        <Text style={styles.buttonText}>
            Adicionar refeição
        </Text>
        </Pressable>
        
        <Text style={{ marginTop: 15 }}>
          Refeições adicionadas: {contador}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    padding: 20,
  },

  header: {
    marginTop: 30,
    marginBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263238',
  },

  subtitle: {
    fontSize: 16,
    color: '#607D8B',
    marginTop: 8,
  },

  content: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 15,
  },

  message: {
    fontSize: 15,
    color: '#607D8B',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#2E7D32',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
