import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tile, {ActiveTile} from './component/tile.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="background">
      <div className="menu">
        <Tile/>
        <ActiveTile/>
      </div>
    </div>
  )
}

export default App
