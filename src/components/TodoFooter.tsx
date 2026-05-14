import { FilterType } from '@/types';
import clsx from 'clsx';
import styles from './TodoFooter.module.css';

type TodoFooterProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: FilterType[] = ['all', 'active', 'completed'];

export default function TodoFooter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.counts}>
        <span className={styles.badge} style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
          {activeCount} active
        </span>
        <span className={styles.badge} style={{ background: '#f3f4f6', color: 'var(--color-text-muted)' }}>
          {completedCount} done
        </span>
      </div>

      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={clsx(styles.filterBtn, { [styles.active]: filter === f })}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear done
        </button>
      )}
    </footer>
  );
}
