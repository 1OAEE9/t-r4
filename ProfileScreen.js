import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ 
  userData, 
  tasks, 
  rewards, 
  onUpdateUserData, 
  onAddTask, 
  onAddReward 
}) {
  const [addTaskModalVisible, setAddTaskModalVisible] = useState(false);
  const [addRewardModalVisible, setAddRewardModalVisible] = useState(false);
  const [ratioModalVisible, setRatioModalVisible] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newRewardName, setNewRewardName] = useState('');
  const [newRatio, setNewRatio] = useState(userData.taskRewardRatio?.toString() || '1');

  const calculateDailyAverage = () => {
    // Simulación - en una app real usarías datos históricos
    const days = 7; // Últimos 7 días
    return {
      tasks: Math.round((userData.totalTaskTime || 0) / days),
      rewards: Math.round((userData.totalRewardTime || 0) / days)
    };
  };

  const handleUpdateRatio = () => {
    const ratio = parseFloat(newRatio);
    if (ratio > 0) {
      onUpdateUserData({ taskRewardRatio: ratio });
      setRatioModalVisible(false);
      Alert.alert('Ratio actualizado', `Nueva relación: 1 min tarea = ${ratio} min recompensa`);
    }
  };

  const dailyAverage = calculateDailyAverage();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>

      {/* Estadísticas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{userData.totalTaskTime || 0}</Text>
            <Text style={styles.statLabel}>Minutos en Tareas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{userData.totalRewardTime || 0}</Text>
            <Text style={styles.statLabel}>Minutos en Recompensas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyAverage.tasks}</Text>
            <Text style={styles.statLabel}>Promedio Diario Tareas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyAverage.rewards}</Text>
            <Text style={styles.statLabel}>Promedio Diario Recompensas</Text>
          </View>
        </View>
      </View>

      {/* Configuración */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configuración</Text>
        
        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setAddTaskModalVisible(true)}
        >
          <Ionicons name="add-circle" size={24} color="#007AFF" />
          <Text style={styles.configButtonText}>Añadir Nueva Tarea</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setAddRewardModalVisible(true)}
        >
          <Ionicons name="add-circle" size={24} color="#34C759" />
          <Text style={styles.configButtonText}>Añadir Nueva Recompensa</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setRatioModalVisible(true)}
        >
          <Ionicons name="settings" size={24} color="#FF9500" />
          <Text style={styles.configButtonText}>
            Ratio Tarea/Recompensa: 1:{userData.taskRewardRatio || 1}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de Tareas y Recompensas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Tareas</Text>
        {tasks.map(task => (
          <View key={task.id} style={styles.listItem}>
            <Text>{task.name}</Text>
            <Text style={styles.durationText}>{task.duration} min</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Recompensas</Text>
        {rewards.map(reward => (
          <View key={reward.id} style={styles.listItem}>
            <Text>{reward.name}</Text>
            <Text style={styles.durationText}>{reward.duration} min</Text>
          </View>
        ))}
      </View>

      {/* Modales para añadir tareas/recompensas y ratio */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addTaskModalVisible}
        onRequestClose={() => setAddTaskModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Añadir Nueva Tarea</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la tarea"
              value={newTaskName}
              onChangeText={setNewTaskName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setAddTaskModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => {
                  if (newTaskName.trim()) {
                    onAddTask(newTaskName.trim());
                    setNewTaskName('');
                    setAddTaskModalVisible(false);
                  }
                }}
              >
                <Text style={styles.confirmButtonText}>Añadir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal similar para recompensas y ratio */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  configButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  configButtonText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  durationText: {
    color: '#666',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 0.48,
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    color: '#333',
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});