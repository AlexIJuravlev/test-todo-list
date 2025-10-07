import styled from "styled-components";

interface InputContainerProps {
  className?: string;
  setContent: (content: string) => void
}

const InputContainer = ({ className, setContent }: InputContainerProps) => {  
  return (
    <div className={className}>
      <input type="text" placeholder="Введите задачу для поиска..." onChange={(e) => setContent(e.target.value)}  />
    </div>
  );
};

export const Input = styled(InputContainer)`
  min-width: 60%;

  input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 25px;
    font-size: 18px;
  }

  input:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }

`;
