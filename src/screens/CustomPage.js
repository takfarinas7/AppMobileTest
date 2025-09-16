// src/screens/TimerScreen.js

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TimerScreen() {
  const [elapsedTime, setElapsedTime] = useState(0); // en ms
  const [isRunning, setIsRunning] = useState(false);

  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsedTime;

      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const diff = now - startTimeRef.current;
        setElapsedTime(diff);
      }, 100); // Mise à jour toutes les 100ms (affichage)

    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setElapsedTime(0);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10); // 2 chiffres

    return `${minutes.toString().padStart(2, '0')}:` +
           `${seconds.toString().padStart(2, '0')}:` +
           `${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chronomètre</Text>
      <Text style={styles.timer}>{formatTime(elapsedTime)}</Text>

      <View style={styles.row}>
        <Button title="Start" onPress={handleStart} disabled={isRunning} />
        <View style={{ width: 12 }} />
        <Button title="Pause" onPress={handlePause} disabled={!isRunning} />
        <View style={{ width: 12 }} />
        <Button title="Reset" onPress={handleReset} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 24, fontWeight: '600' },
  timer: { fontSize: 48, fontWeight: 'bold', marginBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
