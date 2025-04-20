import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { updateEntry } from '../store/slices/timeEntriesSlice';

export const useTimer = () => {
  const dispatch = useDispatch();
  const activeEntry = useSelector((state: RootState) => state.timeEntries.activeEntry);
  const [elapsedTime, setElapsedTime] = useState<number>(0);

  useEffect(() => {
    if (!activeEntry) {
      setElapsedTime(0);
      return;
    }

    // Set initial elapsed time
    const startTime = new Date(activeEntry.startTime).getTime();
    const initialElapsed = activeEntry.duration + (Date.now() - startTime) / 1000;
    setElapsedTime(initialElapsed);

    // Update elapsed time every second
    const interval = setInterval(() => {
      const startTime = new Date(activeEntry.startTime).getTime();
      const elapsed = activeEntry.duration + (Date.now() - startTime) / 1000;
      setElapsedTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeEntry]);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0')
    ].join(':');
  };

  // Detect idle time (no activity for a certain period)
  const detectIdle = (idleThreshold: number = 300) => {
    if (!activeEntry) return;
    
    const now = new Date();
    const idleTime = (now.getTime() - new Date(activeEntry.startTime).getTime()) / 1000;
    
    if (idleTime > idleThreshold) {
      dispatch(updateEntry({
        id: activeEntry.id,
        updates: { isRunning: false, endTime: now.toISOString() }
      }));
    }
  };

  return {
    isRunning: !!activeEntry?.isRunning,
    elapsedTime,
    formattedTime: formatTime(elapsedTime),
    activeEntry,
    detectIdle,
  };
};