import { useEffect, useState } from 'react';
import { MAX_TODO_LENGTH, validateTodoTitle } from '../utils/todoValidation';

export function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [editSubmitted, setEditSubmitted] = useState(false);

  useEffect(() => {
    setDraft(todo.text);
    setEditSubmitted(false);
  }, [todo.text]);

  const editError = validateTodoTitle(draft);
  const isEditTooLong = draft.length > MAX_TODO_LENGTH;
  const showEditError = Boolean(editError) && (isEditTooLong || editSubmitted);

  const startEditing = () => {
    setDraft(todo.text);
    setEditSubmitted(false);
    setIsEditing(true);
  };

  const commitEdit = () => {
    if (editError) {
      setEditSubmitted(true);
      return;
    }

    const trimmed = draft.trim();
    if (trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
    setEditSubmitted(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setEditSubmitted(false);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        {isEditing ? (
          <div className="todo-edit-box">
            <input
              type="text"
              className={`todo-edit-input${showEditError ? ' is-invalid' : ''}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={handleKeyDown}
              aria-invalid={showEditError}
              autoFocus
            />
            {showEditError && (
              <p className="form-error" role="alert">
                {editError}
              </p>
            )}
          </div>
        ) : (
          <span
            onDoubleClick={startEditing}
            title="Двойной клик для редактирования"
          >
            {todo.text}
          </span>
        )}

        <button type="button" onClick={() => onDelete(todo.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}