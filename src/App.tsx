import React, { useState } from "react";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

const App = () => {
  interface Todo {
    id: number;
    title: string;
    completed: boolean;
  }

  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const addTodo = () => {
    if (!title.trim()) return;
    const newTodo: Todo = { id: Date.now(), title, completed: false };
    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const updateTodo = (id: number, newTitle: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  };

  return (
    <div className="h-screen flex flex-col pt-16 items-center bg-[#FAF0EF]">
      <div className="w-[847px] border-b-4 pb-4 border-[#B59C86]">
        <h1 className="text-6xl text-[#0B1F5A]">To do list</h1>
      </div>

      <div className="flex flex-row justify-between w-[822px] h-[145px] rounded-full relative items-center mt-12 bg-white">
        <div className="h-[145px] w-[145px] rounded-l-full flex items-center justify-center bg-[#B69D87]">
          <ImageOutlinedIcon fontSize="large" />
        </div>
        <div className="flex items-center absolute left-38">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter new todo"
            className="w-[597px] border-b-2 border-[#B59C86] p-6 absolute"
          />
        </div>
        <div className="rounded-full h-[50px] w-[50px] bg-[#0A1F56] flex items-center justify-center mr-6">
          <IconButton onClick={addTodo}>
            <AddIcon className="text-white" />
          </IconButton>
        </div>
      </div>

      {todos.map((t) => (
        <div
          key={t.id}
          className="flex flex-row justify-between w-[822px] h-[145px] rounded-full relative items-center mt-12 bg-[#D2C9CA]"
        >
          <div className="h-[145px] w-[145px] rounded-l-full flex items-center justify-center bg-[#B69D87]">
            <ImageOutlinedIcon fontSize="large" />
          </div>
          <div className="flex items-center absolute left-38">
            <input
              type="text"
              value={t.title}
              onChange={(e) => updateTodo(t.id, e.target.value)}
              className="w-[550px] border-b-2 border-[#B59C86] p-6 absolute bg-transparent"
            />
          </div>
          <div className="flex flex-row justify-between gap-2 pr-6">
            <div className="rounded-full h-[50px] w-[50px] bg-[#B59C86] flex items-center justify-center">
              <IconButton onClick={() => removeTodo(t.id)}>
                <DeleteIcon className="text-white" />
              </IconButton>
            </div>
            <div className="rounded-full h-[50px] w-[50px] bg-[#B59C86] flex items-center justify-center">
              <IconButton>
                <DragIndicatorIcon className="text-white" />
              </IconButton>
            </div>
          </div>
        </div>
      ))}

      <div className="flex flex-row pr-8 pl-8 mt-20 w-[60%] gap-3 pt-4 border-t-2 justify-end border-[#B59C86]">
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained">Save</Button>
      </div>
    </div>
  );
};

export default App;
