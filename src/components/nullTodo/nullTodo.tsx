import styled from "styled-components"

interface NullTodoProps {
    className?: string
}

const NullTodoContainer = ({className}: NullTodoProps)=> {
    return (
        <div className={className}>
            <h2>Задач не найдено</h2>
            <img src="/public/undefind.webp" alt="Не найдено" className="img-undefind"/>
        </div>
    )
}

export const NullTodo = styled(NullTodoContainer)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 30px 0 0;

    .img-undefind{
        margin-top: 20px;
        overflow: hidden;
        max-width: 100px;
        max-height: 100px;
    }
`