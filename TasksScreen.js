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

export default function TasksScreen({ tasks, onRecordActivity, onAddTask }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [randomTaskModalVisible, setRandomTaskModalVisible] = useState(false);
  const [addTaskModalVisible, setAddTaskModalVisible] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [duration, setDuration] = useState('');

  const handleRecordActivity = (taskId, minutes) => {
    onRecordActivity('task', taskId, parseInt(minutes));
    setModalVisible(false);
    setDuration('');
    Alert.alert('¡Registro exitoso!', `Tarea registrada por ${minutes} minutos`);
  };

  const getRandomTask = () => {
    if (tasks.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * tasks.length);
    return tasks[randomIndex];
  };

  const handleAddTask = () => {
    if (newTaskName.trim()) {
      onAddTask(newTaskName.trim());
      setNewTaskName('');
      setAddTaskModalVisible(false);
      Alert.alert('¡Tarea añadida!', `"${newTaskName}" ha sido añadida a tus tareas`);
    }
  };

  const randomTask = getRandomTask();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Mis Tareas</Text>
        
        {tasks.map(task => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskName}>{task.name}</Text>
            <Text style={styles.taskDuration}>
              Tiempo total: {task.duration} min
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
          <Text style={styles.buttonText}>Registrar Tarea</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => setRandomTaskModalVisible(true)}
        >
          <Ionicons name="shuffle" size={24} color="white" />
          <Text style={styles.buttonText}>Tarea Aleatoria</Text>
        </TouchableOpacity>
      </View>

      {/* Modal para registrar tarea */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Registrar Tarea</Text>
            <ScrollView>
              {tasks.map(task => (
                <TouchableOpacity
                  key={task.id}
                  style={styles.modalItem}
                  onPress={() => setSelectedTask(task)}
                >
                  <Text>{task.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {selectedTask && (
              <View style={styles.durationContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Duración en minutos"
                  keyboardType="numeric"
                  value={duration}
                  onChangeText={setDuration}
                />
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={() => handleRecordActivity(selectedTask.id, duration)}
                >
                  <Text style={styles.confirmButtonText}>Registrar</Text>
                </TouchableOpacity>
              </View>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal para tarea aleatoria */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={randomTaskModalVisible}
        onRequestClose={() => setRandomTaskModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tarea Aleatoria</Text>
            {randomTask ? (
              <View style={styles.randomTaskContainer}>
                <Text style={styles.randomTaskText}>
                  ¡Tu tarea aleatoria es:{"\n"}{randomTask.name}!
                </Text>
                <View style={styles.durationContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Duración en minutos"
                    keyboardType="numeric"
                    value={duration}
                    onChangeText={setDuration}
                  />
                  <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={() => handleRecordActivity(randomTask.id, duration)}
                  >
                    <Text style={styles.confirmButtonText}>Registrar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <Text>No hay tareas disponibles</Text>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setRandomTaskModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  taskItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  taskName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  taskDuration: {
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
    backgroundColor: '#007AFF',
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
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  durationContainer: {
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 15,
    padding: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#007AFF',
  },
  randomTaskContainer: {
    alignItems: 'center',
  },
  randomTaskText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15,
  },
});