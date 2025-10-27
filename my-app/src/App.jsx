import { useState } from 'react'
import './App.css'
import Welcome from './component/welcom.jsx'
import AppComponent from './component/AddComponent.jsx'
import ColorApp from './component/ColerApp.jsx'
import DemSo from './component/DemSo.jsx'
import ThongBao from './component/ThongBao.jsx'
import Login from './component/Login.jsx'
import Calculator from './component/Calculator.jsx'
import StudentInfoComponent from './component/StudentInfoComponent.jsx'
import ConditionalRendering from './component/ConditionalRendering.jsx'


function App() {
  const [view, setView] = useState('home')

  const renderView = () => {
    switch (view) {

      case 'welcom':
        return <Welcome name="admin" />
      case 'appComponent':
        return <AppComponent />
      case 'colorApp':
        return <ColorApp />
      case 'demSo':
        return <DemSo />
      case 'thongBao':
        return <ThongBao />
      case 'login':
        return <Login />
      case 'caculator':
        return <Calculator />
      case 'StudentInfoComponent':
        return <StudentInfoComponent />
      case 'ConditionalRendering':
        return <ConditionalRendering />
      default:
        return null
    }
  }

  return (
    <div className="App">
      <nav style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setView('welcom')}>Welcom</button>
        <button onClick={() => setView('appComponent')}>appComponent</button>
        <button onClick={() => setView('colorApp')}>Coler APP</button>
        <button onClick={() => setView('demSo')}>đếm số</button>
        <button onClick={() => setView('thongBao')}>alert</button>
        <button onClick={() => setView('login')}>Login</button>
        <button onClick={() => setView('caculator')}>Calculator</button>
        <button onClick={() => setView('StudentInfoComponent')}>Student Info</button>
        <button onClick={() => setView('ConditionalRendering')}>Conditional Rendering</button>
      </nav>
      <main>
        {renderView()}
      </main>
    </div>
  )
}

export default App
