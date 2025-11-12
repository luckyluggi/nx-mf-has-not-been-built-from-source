import styles from './clock.module.css';
import { getCurretTime } from '@org/utils';

export function Clock() {
  return (
    <span className={styles['clock']}>
      {getCurretTime()}
    </span>
  );
}

export default Clock;



