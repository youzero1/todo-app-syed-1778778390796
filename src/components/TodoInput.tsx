import { useState } from 'react';
import { Priority } from '@/types';
import { Plus } from 'lucide-react';
import styles from './TodoInput.module.css';
import clsx from 'clsx';

type TodoInputProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorities: Priority[] = ['low', 'medium', 'high'];

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          className={styles.input}
          type="text"
          placeholder="Add a new task…"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          autoFocus
        />
        <button
          className={styles.addBtn}
          type="submit"
          aria-label="Add todo"
          disabled={!text.trim()}
        >
          <Plus size={22} />
        </button>
      </div>
      <div className={styles.priorities}>
        {priorities.map((p) => (
          <button
            key={p}
            type="button"
            className={clsx(styles.priorityBtn, styles[p], {
              [styles.active]: priority === p,
            })}
            onClick={() => setPriority(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </form>
  );
}
