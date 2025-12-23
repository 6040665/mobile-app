import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
 
export default function App() {
  const [data, setData] = useState([]);
  const today = new Date().toISOString().slice(0, 10);
  const userToFilter = 'sigma';
 
  useEffect(() => {
    fetch('https://to.internus.info/api/monkeyalpha')
      .then((res) => res.json())
      .then((json) => {
        // Filter entries for user "sigma" and for today
        const filtered = json.filter(
          (entry) => entry.user === userToFilter && entry.timestamp.slice(0, 10) === today
        );
 
        // Initialize counts for commands 0 to 9
        const commandTotals = {};
        for (let i = 0; i <= 9; i++) {
          commandTotals[i] = 0;
        }
 
        // Count commands
        filtered.forEach(({ command }) => {
          if (commandTotals.hasOwnProperty(command)) {
            commandTotals[command]++;
          }
        });
 
        const transformed = Object.entries(commandTotals).map(([key, count]) => ({
          label: `Command ${key}`,
          count,
        }));
 
        setData(transformed);
      })
      .catch((error) => console.error('API error:', error));
  }, [today]);
 
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.label}>{item.label}</Text>
        <Text style={styles.count}>{item.count} keer</Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="information-circle-outline" size={24} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );
 
  return (
    <ImageBackground
      source={require('./assets/background.jpg')}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Statistieken</Text>
        <Text style={styles.date}>📅 {today}</Text>
 
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.label}-${index}`}
        />
 
        <StatusBar style="dark" />
      </View>
    </ImageBackground>
  );
}
 
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    marginTop: 50,
    marginHorizontal: 15,
    borderRadius: 15,
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  date: {
    textAlign: 'center',
    color: 'gray',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  label: {
    fontSize: 16,
  },
  count: {
    fontSize: 14,
    color: 'gray',
  },
});