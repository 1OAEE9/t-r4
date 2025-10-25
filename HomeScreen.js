import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen({ userData }) {
  const getMainMessage = () => {
    const taskTime = userData.totalTaskTime || 0;
    const rewardTime = userData.totalRewardTime || 0;
    const ratio = userData.taskRewardRatio || 1;
    
    const availableRewardTime = taskTime * ratio;
    
    if (rewardTime >= availableRewardTime) {
      return "TIEMPO DE TRABAJAR";
    } else {
      return "DISFRUTA DE TUS PLACERES";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainMessage}>{getMainMessage()}</Text>
      <View style={styles.stats}>
        <Text style={styles.statText}>
          Tiempo en tareas: {userData.totalTaskTime || 0} min
        </Text>
        <Text style={styles.statText}>
          Tiempo en recompensas: {userData.totalRewardTime || 0} min
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  mainMessage: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  stats: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statText: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
  },
});