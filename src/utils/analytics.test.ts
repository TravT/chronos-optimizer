import { describe, it, expect } from 'vitest';
import { DEFAULT_TEMPLATE_ITEMS, initYearlySchedules } from './scheduleTemplate';
import { calculateKPIs, buildMinutesMatrix, getDailyFreeIntervals } from './analytics';

describe('Schedule Analytics Engine', () => {
  const mockSchedule = {
    title: 'Test Week',
    items: DEFAULT_TEMPLATE_ITEMS,
    startDate: new Date(2026, 0, 5).getTime()
  };

  it('correctly maps default schedule into minutes matrix', () => {
    const matrix = buildMinutesMatrix(mockSchedule);

    // Monday Gym at 06:30 - 07:15
    // 06:30 is minute 390. 07:15 is minute 435. Gym template end is 07:15, so occupied up to 435.
    // Get ready & Commute starts at 07:15 (minute 435) but since Gym is processed later, Gym overwrites 435.
    expect(matrix.monday[389]).toBeNull();
    expect(matrix.monday[390]?.title).toBe('Gym (Fórmula)');
    expect(matrix.monday[435]?.title).toBe('Gym (Fórmula)');
    expect(matrix.monday[436]?.title).toBe('Get ready & Commute');

    // Monday Work at 08:30 - 17:30
    // 08:30 is 510, 17:30 is 1050
    expect(matrix.monday[511]?.title).toBe('Work');
    expect(matrix.monday[1049]?.title).toBe('Work');

    // Sleep (midnight to 06:15)
    // 06:15 is minute 375. Set by Sleep, so index 375 is occupied.
    expect(matrix.monday[0]?.title).toBe('Sleep');
    expect(matrix.monday[375]?.title).toBe('Sleep');
    expect(matrix.monday[376]).toBeNull();
  });

  it('correctly calculates free intervals and deep blocks', () => {
    const matrix = buildMinutesMatrix(mockSchedule);
    const intervals = getDailyFreeIntervals(matrix);

    // Saturday has free time from 06:15 to 23:15 (17 hours = 1020 minutes)
    // Free time starts at 06:16 (minute 376) because minute 375 is occupied by Sleep
    const satIntervals = intervals.saturday;
    expect(satIntervals.length).toBe(1);
    expect(satIntervals[0].start).toBe(376); // 06:16
    expect(satIntervals[0].end).toBe(1394); // 23:14 (23*60 + 15 - 1)
    expect(satIntervals[0].end - satIntervals[0].start + 1).toBe(1019);
  });

  it('correctly computes all KPIs and projections for the default template', () => {
    const kpis = calculateKPIs(mockSchedule);

    // Assert specific values computed for the baseline schedule
    expect(kpis.freePct).toBe(27); // 2688 / 10080 = 26.66% -> 27%
    expect(kpis.freeHours).toBe('44.8');
    expect(kpis.score).toBe(90); // 50 + 15(gym) + 15(focus) + 10(work) = 90
    expect(kpis.sleepConsistency).toBe(98);
    expect(kpis.focusRatio).toBe('1:1.1'); // Focus 8h, Wind-down 7h + Flavia 1.5h = 8.5h. 8.5 / 8 = 1.06 -> 1.1
    expect(kpis.overhead).toBe(23); // Commute 10.25h / Work 45h = 22.77% -> 23%
    expect(kpis.activeRatio).toBe('1:8'); // Sedentary 94h / Active 12.5h = 7.52 -> 1:8
    expect(kpis.numFreeBlocks).toBe(3); // Friday evening, Saturday, Sunday

    // Projections
    expect(kpis.gymProj).toBe(117); // 2.25 * 52 = 117
    expect(kpis.focusProj).toBe(416); // 8 * 52 = 416
    expect(kpis.sleepProj).toBe(2548); // 49 * 52 = 2548
    expect(kpis.freeProj).toBe(2330); // 44.8 * 52 = 2330
  });

  it('correctly generates 52 weeks in yearly schedules initialization', () => {
    const yearly = initYearlySchedules();
    expect(yearly.length).toBe(52);
    expect(yearly[0].title).toContain('Week 1');
    expect(yearly[51].title).toContain('Week 52');
  });
});
