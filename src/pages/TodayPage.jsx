import Header from '../components/Header'
import TodoForm from '../components/TodoForm'
import FilterBar from '../components/FilterBar'
import TodoList from '../components/TodoList'
import SummaryBar from '../components/SummaryBar'

export default function TodayPage() {
  return (
    <div>
      <Header />
      <TodoForm />
      <FilterBar />
      <TodoList />
      <SummaryBar />
    </div>
  )
}
