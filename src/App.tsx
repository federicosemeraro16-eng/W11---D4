import './App.css'
import { Routes,Route } from 'react-router'
import Header  from './components/fixeed_components/Header'
import DetailComponent from './components/DetailComponent'
import News from './components/News'
import Saved from './components/Saved'


function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<News/>}></Route>
      <Route 
      path="/details/:elementId"
      element={<DetailComponent/>}
      />
      <Route path='/saved' element={<Saved/>}></Route>
    </Routes>
      
    </>
  )
}

export default App
