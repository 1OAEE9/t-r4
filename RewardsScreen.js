import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  ScrollView,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RewardsScreen({ rewards, onRecordActivity, onAddReward }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [randomRewardModalVisible, setRandomRewardModalVisible] = useState(false);
  const [addRewardModalVisible, setAddRewardModalVisible] = useState(false);
  const [newRewardName, setNewRewardName] = useState('');
  const [selectedReward, setSelectedReward] = useState(null);
  const [duration, setDuration] = useState('');

  const handleRecordActivity = (rewardId, minutes) => {
    onRecordActivity('reward', rewardId, parseInt(minutes));
    setModalVisible(false);
    setDuration('');
    Alert.alert('¡Disfruta!', `Recompensa registrada por ${minutes} minutos`);
  };

  const getRandomReward = () => {
    if (rewards.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * rewards.length);
    return rewards[randomIndex];
  };

  const handleAddReward = () => {
    if (newRewardName.trim()) {
      onAddReward(newRewardName.trim());
      setNewRewardName('');
      setAddRewardModalVisible(false);
      Alert.alert('¡Recompensa añadida!', `"${newRewardName}" ha sido añadida a tus recompensas`);
    }
  };

  const randomReward = getRandomReward();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Mis Recompensas</Text>
        
        {rewards.map(reward => (
          <View key={reward.id} style={styles.rewardItem}>
            <Text style={styles.rewardName}>{reward.name}</Text>
            <Text style={styles.rewardDuration}>
              Tiempo total: {reward.duration} min
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="time" size={24} color="white" />
          <Text style={styles.buttonText}>Registrar Recompensa</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => setRandomRewardModalVisible(true)}
        >
          <Ionicons name="shuffle" size={24} color="white" />
          <Text style={styles.buttonText}>Recompensa Aleatoria</Text>
        </TouchableOpacity>
      </View>

      {/* Modales similares a TasksScreen pero para recompensas */}
      {/* ... (código similar al modal de TasksScreen pero adaptado para recompensas) */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  rewardItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  rewardDuration: {
    fontSize: 14,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  button: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.45,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
  },
  // ... (estilos similares a TasksScreen para modales)
});