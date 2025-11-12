import { useParams } from "react-router-dom";

export function TodoDetailPage() {
  const { todoId } = useParams();
  if (!todoId) {
    return <div>Todo not found</div>;
  }
  return (
    <div>Todo {todoId} Detail Page</div>
  );
}

export default TodoDetailPage;
