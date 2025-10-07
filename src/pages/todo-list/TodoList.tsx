import styled from "styled-components";
import {
  AddNewTodoAndEdit,
  CountTodo,
  Input,
  Modal,
  NullTodo,
  SelectTask,
  TodosItem,
} from "../../components";
import { useMemo, useState } from "react";

interface TodoListProps {
  className?: string;
}

export interface Todo {
  id: string;
  content: string;
  complited: boolean;
  publishedAt: string;
}

const KEY_STATE = "todos";

type CheckFilter = "all" | "true" | "false";

const TodoListContainer = ({ className }: TodoListProps) => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saveTodos = localStorage.getItem(KEY_STATE);
    return saveTodos ? JSON.parse(saveTodos) : [];
  });

  const [isModal, setIsModal] = useState(false);
  const [search, setSearch] = useState("");
  const [editMode, setEditMode] = useState<Todo | null>(null);
  const [isCheck, setCheck] = useState<CheckFilter>("all");

  const closeModal = () => {
    setIsModal(false);
    setEditMode(null);
  };
  const openModal = () => {
    setIsModal(true);
  };
  const openEditMode = ({ id, content, publishedAt, complited }: Todo) => {
    setEditMode({
      id,
      content,
      publishedAt,
      complited,
    });
    setIsModal(true);
  };

  const filterTodos = useMemo(() => {
    let result = todos;

    if (search.trim()) {
      return result.filter((i) =>
        i.content.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (isCheck === "true") {
      return todos.filter((i) => i.complited === true);
    } else if (isCheck === "false") {
      return todos.filter((i) => i.complited === false);
    }

    return result;
  }, [todos, search, isCheck]);

  console.log(isCheck);

  const addTodo = (text: string) => {
    if (text.length < 3) {
      return;
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      content: text,
      complited: false,
      publishedAt: new Date().toLocaleString(),
    };
    const updateTodos = [...todos, newTodo];
    setTodos(updateTodos);
    localStorage.setItem(KEY_STATE, JSON.stringify(updateTodos));
    closeModal();
  };

  const deleteTodo = (id: string) => {
    const deleteItem = todos.filter((item) => item.id !== id);
    setTodos(deleteItem);
    localStorage.setItem(KEY_STATE, JSON.stringify(deleteItem));
  };

  const checkItem = (id: string) => {
    const updateItem = todos.map((item) =>
      item.id === id ? { ...item, complited: !item.complited } : item
    );
    setTodos(updateItem);
    localStorage.setItem(KEY_STATE, JSON.stringify(updateItem));
  };

  const editItem = (id: string, newContent: string) => {
    if (newContent.length < 3) {
      return;
    }
    const editItem = todos.map((i) =>
      i.id === id ? { ...i, content: newContent } : i
    );
    setTodos(editItem);
    localStorage.setItem(KEY_STATE, JSON.stringify(editItem));
    closeModal();
  };

  console.log(todos);

  return (
    <div className={className}>
      <CountTodo array={todos}/>

      <div className="search">
        <Input setContent={setSearch} />
        <SelectTask isCheck={isCheck} setIsCheck={setCheck} />
        <button onClick={openModal} className="btn">
          +
        </button>
      </div>

      <Modal isOpen={isModal} onClose={closeModal}>
        <AddNewTodoAndEdit
          onAdd={addTodo}
          onCancel={closeModal}
          onEdit={editItem}
          editTodo={editMode}
        />
      </Modal>

      {todos.length == 0 ? (
        <NullTodo />
      ) : (
        filterTodos.map(({ id, content, complited, publishedAt }) => (
          <TodosItem
            key={id}
            content={content}
            publishedAt={publishedAt}
            complited={complited}
            deleteTodo={() => deleteTodo(id)}
            onCheked={() => checkItem(id)}
            openEdit={() =>
              openEditMode({ id, content, complited, publishedAt })
            }
          />
        ))
      )}
    </div>
  );
};

export const TodoList = styled(TodoListContainer)`
  width: 100%;
  .search {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 35px;
  }

  .btn {
    width: 50px;
    height: 50px;
    display: flex;
    font-size: 50px;
    align-items: center;
    justify-content: center;
    padding: 10px;
    border-radius: 25px;
    border: 1px solid transparent;
    background-color: #007bffa7;
    color: white;
    transition: all 0.1s;
  }

  .btn:hover {
    background-color: white;
    color: #007bffa7;
    outline: 2px solid #007bffa7;

    transition: all 0.1s;
  }
`;
