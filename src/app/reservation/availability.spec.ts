import { pickupDays } from './availability';

describe('pickupDays', () => {
  const monday = new Date(2026, 11, 21, 10, 0);

  it('empieza mañana, cubre 12 días y no abre domingos', () => {
    const days = pickupDays(5, monday);
    expect(days[0].key).toBe('2026-12-22');
    expect(days).toHaveLength(12);
    expect(days.map((d) => d.key)).not.toContain('2026-12-27');
  });

  it('a las 23:30 el primer día sigue siendo mañana en hora local', () => {
    expect(pickupDays(5, new Date(2026, 11, 21, 23, 30))[0].key).toBe('2026-12-22');
  });

  it('cruza el año sin saltarse días', () => {
    const keys = pickupDays(5, new Date(2026, 11, 28)).map((d) => d.key);
    expect(keys).toContain('2026-12-31');
    expect(keys).toContain('2027-01-02');
  });

  it('entre semana abre de 9 a 17 y el sábado de 9 a 12', () => {
    const days = pickupDays(5, monday);
    const tue = days.find((d) => d.key === '2026-12-22')!;
    const sat = days.find((d) => d.key === '2026-12-26')!;
    expect(tue.slots.map((s) => s.time)).toEqual([
      '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    ]);
    expect(sat.slots.map((s) => s.time)).toEqual(['09:00', '10:00', '11:00', '12:00']);
  });

  it('los feriados aparecen cerrados y sin horas', () => {
    const days = pickupDays(5, monday);
    expect(days.find((d) => d.key === '2026-12-25')).toMatchObject({ closed: true, available: false, slots: [] });
    expect(days.find((d) => d.key === '2027-01-01')?.closed).toBe(true);
    expect(days.find((d) => d.key === '2026-12-24')?.closed).toBe(false);
  });

  it('etiqueta el día en español', () => {
    expect(pickupDays(5, monday)[0]).toMatchObject({
      weekday: 'mar',
      day: 22,
      month: 'dic',
      label: 'martes 22 de diciembre',
    });
  });

  it('la simulación es estable y tiene horas ocupadas', () => {
    const days = pickupDays(5, monday);
    expect(pickupDays(5, monday)).toEqual(days);
    expect(days.flatMap((d) => d.slots).some((s) => !s.available)).toBe(true);
    expect(days.every((d) => d.available === d.slots.some((s) => s.available))).toBe(true);
  });

  // Se recorren varios productos porque no se sabe de antemano qué día cae lleno
  it('simula días llenos: abiertos pero sin horas libres', () => {
    const full = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .flatMap((id) => pickupDays(id, monday))
      .filter((d) => !d.closed && !d.available);
    expect(full.length).toBeGreaterThan(0);
    expect(full.every((d) => d.slots.length > 0 && d.slots.every((s) => !s.available))).toBe(true);
  });
});
