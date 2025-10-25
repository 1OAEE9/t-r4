import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_DATA: 'user_data',
  TASKS: 'tasks',
  REWARDS: 'rewards'
};

export const saveUserData = async (userData) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const loadUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading user data:', error);
    return null;
  }
};

export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

export const loadTasks = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading tasks:', error);
    return null;
  }
};

export const saveRewards = async (rewards) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.REWARDS, JSON.stringify(rewards));
  } catch (error) {
    console.error('Error saving rewards:', error);
  }
};

export const loadRewards = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.REWARDS);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading rewards:', error);
    return null;
  }
};