import axios from "axios";
import { createContext, useState } from "react";

const TodoContext = createContext(); //Create TodoContext

//Create Provider
export const TodosProvider = ({ children }) => {
  //Manage Todos states Globally
  const [todos, setTodos] = useState([]);

  const getAllTodos = async () => {
    const response = await axios.get("http://localhost:8000/todos");
    console.log("Response", response.data);
    setTodos(response.data);
  };
  return (
    <TodoContext.Provider value={{ todos, setTodos, getAllTodos }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContext;
