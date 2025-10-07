import { useEffect, useState } from "react";
import styled from "styled-components";

interface AddNewTodoAndEditContainerProps {
  className?: string;
  onAdd: (text: string) => void;
  onEdit?: (id: string, newText: string) => void;
  onCancel: () => void;
  editTodo?: {
    id: string;
    content: string;
  } | null;
}

const AddNewTodoAndEditContainer = ({
  className,
  onAdd,
  onCancel,
  onEdit,
  editTodo,
}: AddNewTodoAndEditContainerProps) => {

  const [content, setContent] = useState("");

  useEffect(() => {
    if (editTodo) {
      setContent(editTodo.content);
    } else {
      setContent("");
    }
  }, [editTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      if (editTodo) {
        onEdit?.(editTodo.id, content);
      } else {
        onAdd(content.trim());
        setContent("");
      }
    }
  };
  
  return (
    <div className={className}>
      <form onSubmit={handleSubmit}>
        {!editTodo ? <h2>Новая задача</h2> : <h2>Редактирование</h2>}
        <textarea
          className="add-todo"
          value={content}
          placeholder="Описание задачи..."
          onChange={({ target }) => setContent(target.value)}
          rows={3}
          autoFocus
        >
          {content}
        </textarea>
        <div className="control-panel">
          <button className="control-btn submit" type="submit">
            {!editTodo ? 'Создать' : 'Сохранить'}
          </button>
          <button className="control-btn cancel" onClick={onCancel}>
            Закрыть
          </button>
        </div>
      </form>
    </div>
  );
};

export const AddNewTodoAndEdit = styled(AddNewTodoAndEditContainer)`
  margin: 20px 0;

  h2 {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20px 0;
  }

  .add-todo {
    resize: none;
    width: 200px;
    margin: 0 0 20px;
    border-radius: 5px;
  }

  .control-panel {
    display: flex;
    justify-content: space-between;
  }

  .control-btn {
    padding: 5px;
    border-radius: 25px;
    border: 1px solid black;
  }

  .submit {
    background-color: #04f004;
  }

  .submit:hover {
    box-shadow: 0 0 5px 0 #04f004;
  }

  .cancel {
    background-color: #f00408;
    color: white;
  }
  .cancel:hover {
    box-shadow: 0 0 5px 0 #f00408;
  }
`;
