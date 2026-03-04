import './App.css'
import FoodCard from './components/FoodCard'

const item = {
  title: "Vada Pav",
  description: "This is a stylish dish",
  img: "/vite.svg"
}

function App() {
  return (
    <div>
      Hello World
      <FoodCard food_item={item} />
    </div>
  )
}

export default App
