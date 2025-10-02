import { Route, Routes } from "react-router"
import styled from "styled-components"


function App() {

  const App = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1200px;
  background-color: white;
  height: 100vh;
  `

  return (
    <App>
      <Routes>
        <Route path="/" element={<div>TodoList</div>}/>
        <Route path="/:id" element={<div>TodoItem</div>}/>
        <Route path="*" element={<div>Error</div>}/>
      </Routes>
    </App>
      
  )
}

export default App
