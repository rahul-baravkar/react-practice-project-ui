import { useState } from 'react'
import { Routes , Route } from 'react-router-dom'
import Navbar from './components1/Navbar/Navbar'
import Overview from './pages/Overview'
import CurrentLogs from './pages/CurrentLogs'
import DailySensorLogs from './pages/DailySensorLogs'
import AccumulationLogs from './pages/AccumulationLogs'
import SignUp from './pages/SignUp'
import Tickets from './pages/Tickets'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <div>
      <Routes>
        <Route path="/" element={<Overview/>}/>
        <Route path="/currentlog" element={<CurrentLogs/>}/>
        <Route path="/dailylog" element={<DailySensorLogs/>}/>
        <Route path="/ticket" element={<Tickets/>}/>
        <Route path="/accumulationlogs" element={<AccumulationLogs/>}/>
        <Route path="/signup" element={<SignUp/>}/>


      </Routes>
      
    </div>
      
    </>
  )
}

export default App
