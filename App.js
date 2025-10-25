import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Pantallas
import HomeScreen from './screens/HomeScreen';
import TasksScreen from './screens/TasksScreen';
import RewardsScreen from './screens/RewardsScreen';
import ProfileScreen from './screens/ProfileScreen';

// Utilidades de almacenamiento
import { 
  loadUserData, 
  saveUserData, 
  loadTasks, 
  saveTasks, 
  loadRewards, 
  saveRewards 
} from './utils/storage';

const Tab = createBottomTabNavigator();

export default function App() {
  const [userData, setUserData] = useState({
    totalTaskTime: 0,
    totalRewardTime: 0,
    dailyAverage: { tasks: 0, rewards: 0 },
    taskRewardRatio: 1 // 1 minuto de tarea = 1 minuto de recompensa
  });

  const [tasks, setTasks] = useState([
    { id: '1', name: 'Estudiar', duration: 0 },
    { id: '2', name: 'Trabajar', duration: 0 },
    { id: '3', name: 'Ejercicio', duration: 0 }
  ]);

  const [rewards, setRewards] = useState([
    { id: '1', name: 'Ver TV', duration: 0 },
    { id: '2', name: 'Jugar videojuegos', duration: 0 },
    { id: '3', name: 'Salir a pasear', duration: 0 }
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const savedUserData = await loadUserData();
    const savedTasks = await loadTasks();
    const savedRewards = await loadRewards();

    if (savedUserData) setUserData(savedUserData);
    if (savedTasks) setTasks(savedTasks);
    if (savedRewards) setRewards(savedRewards);
  };

  const updateUserData = async (newData) => {
    const updatedData = { ...userData, ...newData };
    setUserData(updatedData);
    await saveUserData(updatedData);
  };

  const addTask = async (taskName) => {
    const newTask = {
      id: Date.now().toString(),
      name: taskName,
      duration: 0
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  const addReward = async (rewardName) => {
    const newReward = {
      id: Date.now().toString(),
      name: rewardName,
      duration: 0
    };
    const updatedRewards = [...rewards, newReward];
    setRewards(updatedRewards);
    await saveRewards(updatedRewards);
  };

  const recordActivity = async (type, activityId, minutes) => {
    if (type === 'task') {
      const updatedTasks = tasks.map(task =>
        task.id === activityId
          ? { ...task, duration: task.duration + minutes }
          : task
      );
      setTasks(updatedTasks);
      await saveTasks(updatedTasks);
      
      const newTotalTaskTime = userData.totalTaskTime + minutes;
      await updateUserData({
        totalTaskTime: newTotalTaskTime
      });
    } else {
      const updatedRewards = rewards.map(reward =>
        reward.id === activityId
          ? { ...reward, duration: reward.duration + minutes }
          : reward
      );
      setRewards(updatedRewards);
      await saveRewards(updatedRewards);
      
      const newTotalRewardTime = userData.totalRewardTime + minutes;
      await updateUserData({
        totalRewardTime: newTotalRewardTime
      });
    }
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Tareas') iconName = focused ? 'list' : 'list-outline';
            else if (route.name === 'Recompensas') iconName = focused ? 'gift' : 'gift-outline';
            else if (route.name === 'Perfil') iconName = focused ? 'person' : 'person-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home">
          {() => <HomeScreen userData={userData} />}
        </Tab.Screen>
        <Tab.Screen name="Tareas">
          {() => (
            <TasksScreen 
              tasks={tasks}
              onRecordActivity={recordActivity}
              onAddTask={addTask}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Recompensas">
          {() => (
            <RewardsScreen 
              rewards={rewards}
              onRecordActivity={recordActivity}
              onAddReward={addReward}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Perfil">
          {() => (
            <ProfileScreen 
              userData={userData}
              tasks={tasks}
              rewards={rewards}
              onUpdateUserData={updateUserData}
              onAddTask={addTask}
              onAddReward={addReward}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}