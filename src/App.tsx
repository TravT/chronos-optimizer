import React, { useState, useEffect } from 'react';
import { ScheduleData } from './types/schedule';
import { initYearlySchedules } from './utils/scheduleTemplate';
import { calculateKPIs } from './utils/analytics';

const LOCAL_STORAGE_KEY = 'chronos_schedule_data';

function App() {
  const [scheduleData, setScheduleData] = useState<ScheduleData>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.schedules && parsed.schedules.length > 0) {
          return parsed as ScheduleData;
        }
      } catch (e) {
        console.error('Failed to parse schedule data from localStorage', e);
      }
    }

    return {
      dataCheck: '69761aa6-de4c-4013-b455-eb2a91fb2b76',
      saveVersion: 4,
      schedules: initYearlySchedules(),
      currentSchedule: 0
    };
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(scheduleData));
  }, [scheduleData]);

  const currentWeek = scheduleData.schedules[scheduleData.currentSchedule];
  const kpis = currentWeek ? calculateKPIs(currentWeek) : null;

  const handlePrevWeek = () => {
    if (scheduleData.currentSchedule > 0) {
      setScheduleData(prev => ({
        ...prev,
        currentSchedule: prev.currentSchedule - 1
      }));
    }
  };

  const handleNextWeek = () => {
    if (scheduleData.currentSchedule < 51) {
      setScheduleData(prev => ({
        ...prev,
        currentSchedule: prev.currentSchedule + 1
      }));
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Chronos Optimizer</h1>
      {currentWeek && (
        <div>
          <h2>Current Week: <span data-testid="week-title">{currentWeek.title}</span></h2>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button onClick={handlePrevWeek} disabled={scheduleData.currentSchedule === 0}>
              Previous Week
            </button>
            <button onClick={handleNextWeek} disabled={scheduleData.currentSchedule === 51}>
              Next Week
            </button>
          </div>
          {kpis && (
            <div>
              <h3>KPI Summary:</h3>
              <ul>
                <li>Free Time: {kpis.freePct}% ({kpis.freeHours} hrs)</li>
                <li>Balance Score: {kpis.score}/100</li>
                <li>Sleep Consistency: {kpis.sleepConsistency}%</li>
                <li>Focus-to-Leisure: {kpis.focusRatio}</li>
                <li>Prep Overhead: {kpis.overhead}%</li>
                <li>Active-to-Sedentary: {kpis.activeRatio}</li>
                <li>Deep Blocks: {kpis.numFreeBlocks}</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
