import { useState } from 'react'
import Scene from './components/Scene'
import UI from './components/UI'

function App() {
  const [year, setYear] = useState(0) // 0 to 20

  return (
    <>
      <Scene year={year} />
      <UI year={year} setYear={setYear} />
    </>
  )
}

export default App
