import { describe, expect, it } from 'vitest';
import { decideAlert } from './alerts';

describe('decideAlert', () => {
  it('sin cambios o con mejora no alerta', () => {
    expect(decideAlert('B', 'B', null)).toBeNull();
    expect(decideAlert('C', 'A', 'C')).toBeNull();
    expect(decideAlert(null, 'A', null)).toBeNull();
  });

  it('alerta cuando la nota baja', () => {
    expect(decideAlert('B', 'C', null)).toEqual({ type: 'grade_drop', previousGrade: 'B' });
  });

  it('alerta al quedar debajo del umbral, también en el primer puntaje', () => {
    expect(decideAlert('C', 'D', 'C')).toEqual({ type: 'threshold_crossed', previousGrade: 'C' });
    expect(decideAlert(null, 'E', 'C')).toEqual({ type: 'threshold_crossed', previousGrade: null });
  });

  it('repite la alerta de umbral en cada escaneo mientras siga debajo', () => {
    expect(decideAlert('D', 'D', 'B')).toEqual({ type: 'threshold_crossed', previousGrade: 'D' });
    expect(decideAlert('D', 'F', 'C')).toEqual({ type: 'threshold_crossed', previousGrade: 'D' });
    expect(decideAlert('E', 'D', 'C')).toEqual({ type: 'threshold_crossed', previousGrade: 'E' });
  });

  it('en el umbral o por encima solo alerta si la letra baja', () => {
    expect(decideAlert('C', 'C', 'C')).toBeNull();
    expect(decideAlert('A', 'B', 'C')).toEqual({ type: 'grade_drop', previousGrade: 'A' });
  });

  it('sin umbral (se guarda F) nunca alerta por umbral', () => {
    expect(decideAlert('F', 'F', 'F')).toBeNull();
  });
});
