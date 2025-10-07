import styled from "styled-components";


interface TodosItemProps {
  className?: string;
  content: string;
  complited: boolean;
  publishedAt: string;
  onCheked: () => void;
  deleteTodo: () => void;
  openEdit: () => void
}

const TodosItemContainer = ({
  className,
  content,
  complited,
  publishedAt,
  onCheked,
  deleteTodo,
  openEdit
}: TodosItemProps) => {
  return (
    <div className={className}>
      <div className="item">
        <div className="publishedAt">{publishedAt}</div>
        <div>{content}</div>
        <input type="checkbox" defaultChecked={complited} onClick={onCheked} />
      </div>
      <div className="control-panel">
        <i
          className="fa fa-pencil-square-o"
          aria-hidden="true"
          onClick={openEdit}
        ></i>
        <i
          className="fa fa-window-close"
          aria-hidden="true"
          onClick={deleteTodo}
        ></i>
      </div>
    </div>
  );
};

export const TodosItem = styled(TodosItemContainer)`
  display: flex;
  margin: 20px auto;
  max-width: 70%;

  .item {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid #007bffa7;
    border-radius: 25px;
    padding: 15px;
  }

  .control-panel {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .fa {
    margin: 0 5px;
    font-size: 25px;
  }

  .fa-pencil-square-o {
    color: #00469090;
  }

  .fa-window-close {
    color: #d00000;
  }
`;
