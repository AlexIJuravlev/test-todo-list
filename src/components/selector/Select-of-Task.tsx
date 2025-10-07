import styled from "styled-components"

type CheckFilter = 'all' | 'true' | 'false'


interface SelectTaskProps{
    className?: string,
    isCheck: CheckFilter,
    setIsCheck: (value: CheckFilter) => void
}

const SelectTaskContainer = ({className,isCheck, setIsCheck} :SelectTaskProps)=>{
    
    return (
        <div className={className}>
            <select value={isCheck} onChange={(e)=>setIsCheck(e.target.value as CheckFilter)}>
                <option value='all'>Все задачи</option>
                <option value='true'>Выполненые</option>
                <option value='false'>Активные</option>
            </select>
        </div>
    )
}

export const SelectTask = styled(SelectTaskContainer)`
    select{
        padding: 10px 5px;
        border: 1px solid #ddd;
        border-radius: 25px;
    }

    select:focus{
        outline: 2px solid #007bffa7;
    }
`