import styled from "styled-components";
import type { Todo } from "../../pages";

interface CountProps {
  className?: string;
  array: Todo[];
}

const CountTodoContainer = ({ className, array}: CountProps) => {
  return (
    <div className={className}>
      <span>
        Осталось {array.filter((i) => i.complited === false).length} активные задач(и)
      </span>
    </div>
  );
};

export const CountTodo = styled(CountTodoContainer)`
    display: flex;
    margin: 10px 0;
    align-items: center;
    justify-content: center;
`
