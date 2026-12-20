import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { businessInfo as fallbackBusinessInfo } from '../../data/menu';

const HoursContainer = styled.div`
  width: 800px;
  max-width: 800px;
  align-self: center;
  padding: 0 20px;
  margin: 40px 0;
  
  @media (max-width: 840px) {
    width: 90vw;
  }
  
  @media (max-width: 768px) {
    width: 90vw;
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    width: 95vw;
    padding: 0 10px;
  }
`;

const HoursHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  margin-bottom: 20px;
`;

const HoursTitle = styled.span`
  color: var(--color-brand);
  font-size: 32px;
  font-weight: bold;
  padding-right: 20px;
  white-space: nowrap;
  letter-spacing: 1px;
  
  @media (max-width: 768px) {
    font-size: 28px;
  }
  
  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

const Divider = styled.div`
  height: 1px;
  width: 100%;
  background-color: var(--color-accent);
  opacity: 0.8;
`;

const HoursRow = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 18px 0;
  border-bottom: 1px solid rgba(205, 196, 157, 0.2);
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 480px) {
    padding: 12px 0;
    gap: 8px;
  }
`;

const DayText = styled.span`
  color: var(--color-brand);
  font-size: 30px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  min-width: 280px;
  
  @media (max-width: 768px) {
    font-size: 26px;
    min-width: 240px;
  }
  
  @media (max-width: 480px) {
    font-size: 18px;
    min-width: 120px;
    flex: 1;
  }
`;

const TimeBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
  flex: 1;
  justify-content: flex-end;
  
  @media (max-width: 480px) {
    gap: 8px;
    flex: none;
  }
`;

const TimeText = styled.span`
  color: var(--color-white);
  font-size: 30px;
  font-weight: 300;
  min-width: 80px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 26px;
    min-width: 70px;
  }
  
  @media (max-width: 480px) {
    font-size: 20px;
    min-width: 45px;
  }
`;

const TimeDivider = styled.div`
  width: 30px;
  height: 1px;
  background-color: var(--color-accent);
  opacity: 0.6;
  
  @media (max-width: 480px) {
    width: 12px;
  }
`;

/**
 * BusinessHours supporte deux formats pour `businessInfo.hours` :
 * 1. Tableau dynamique (nouveau) : Array<{ key, label, open, close, isToday }>
 * 2. Objet legacy : Record<jour, { open, close }> (fallback statique du menu.js)
 *
 * Le tableau dynamique est le format pivot depuis 2026-05-16 (7 jours glissants
 * à partir d'aujourd'hui, calculés selon les events programmés).
 */
// Heures du temps des Fêtes 2026, paroles de Cédric du 15/12/2026 (11h13 à 11h18, session Hermès ; lettre à
// Madeleine, fil « Horaire temps des fêtes »). La fonction des heures de la base ne sait pas encore dire
// « fermé » ni « ouverture à 9 h » : cet avis la corrige à l'affichage, jusqu'au 3 janvier 2027.
// Les fermetures des 26/12 et 2/01 ne sont pas tranchées : on ne touche qu'à l'ouverture (9 h).
const FETES_2026 = {
  '2026-12-23': { close: '19h00' },
  '2026-12-24': { ferme: true },
  '2026-12-25': { ferme: true },
  '2026-12-26': { open: '9h00' },
  '2026-12-30': { close: '19h00' },
  '2026-12-31': { ferme: true },
  '2027-01-01': { ferme: true },
  '2027-01-02': { open: '9h00' },
}
const FETES_FIN = '2027-01-03'

const appliquerFetes = (row) => {
  const reg = FETES_2026[row.key]
  if (!reg) return row
  if (typeof row.key === 'string' && row.key >= FETES_FIN) return row
  if (reg.ferme) return { ...row, open: 'FERMÉ', close: '', ferme: true }
  return { ...row, open: reg.open || row.open, close: reg.close || row.close }
}

const BusinessHours = ({ businessInfo }) => {
  const source = businessInfo || fallbackBusinessInfo;
  const hoursData = Array.isArray(source.hours)
    ? source.hours.map((h) => ({
        key: h.key,
        day: h.label,
        open: h.open,
        close: h.close,
        isToday: !!h.isToday,
      })).map(appliquerFetes)
    : Object.entries(source.hours).map(([day, hours]) => ({
        key: day,
        day: day.toUpperCase(),
        open: hours.open,
        close: hours.close,
        isToday: false,
      }));

  return (
    <HoursContainer>
      <HoursHeader>
        <HoursTitle>HORAIRE</HoursTitle>
        <Divider />
      </HoursHeader>

      {hoursData.map((schedule, index) => (
        <HoursRow
          key={schedule.key}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.02, duration: 0.2 }}
          style={schedule.isToday ? { background: 'rgba(247, 209, 53, 0.08)', borderRadius: 8, paddingLeft: 12, paddingRight: 12 } : undefined}
        >
          <DayText>{schedule.day}</DayText>
          <TimeBlock>
            <TimeText>{schedule.open}</TimeText>
            {schedule.ferme ? null : <TimeDivider />}
            {schedule.ferme ? null : <TimeText>{schedule.close}</TimeText>}
          </TimeBlock>
        </HoursRow>
      ))}

    </HoursContainer>
  );
};

export default BusinessHours;
