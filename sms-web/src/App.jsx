import { useState } from 'react'
import './index.css'
import CJCDashboard from './CJCDashboard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CJCDashboard/>
      </>
  )
}
export default App;