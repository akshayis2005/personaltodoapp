import { useSelector } from 'react-redux'
import { selectVisibleTodos } from '../store/selectors'
import TodoItem from './TodoItem'

export default function TodoList() {
  const todos = useSelector(selectVisibleTodos)

  if (todos.length === 0) {
    return (
      <div className="px-8 py-16 text-center sm:px-10">
        <p className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-xl font-bold text-indigo-600">
          ✓
        </p>
        <h2 className="text-lg font-semibold text-slate-800">Nothing here yet</h2>
        <p className="mt-1 text-sm text-slate-500">Add a task above or adjust your filters to see more.</p>
      </div>
    )
  }

  return (
    <ul className="py-1">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
