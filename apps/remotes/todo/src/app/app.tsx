import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import TodoPage from "./page";
import Layout from "./layout";
import TodoDetailPage from "./todoDetailPage";

export function App() {
  return (
    <Routes>
        <Route path="/" element={<Layout />}>
            <Route index element={<TodoPage />} />
            <Route path="/todos/:todoId" element={<TodoDetailPage />} />
        </Route>
    </Routes>
  );
}

export default App;


