import { Route, Routes } from "react-router"
import styled from "styled-components"
import { TodoList } from "./pages"


function App() {

  const App = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 1200px;
  background-color: white;
  min-height: 100vh;
  `

  const Todo = styled.h1`
    width: 100%;
    margin: 25px auto;
    display: flex;
    justify-content: center;
  `

  return (
    
    <App>
      <Todo>Todo List</Todo>
      <Routes>
        <Route path="/" element={<TodoList/>}/>
        <Route path="*" element={<div>Error</div>}/>
      </Routes>
    </App>
      
  )
}

export default App
