import { BrowserRouter,Routes,Route } from "react-router-dom"
import About from "./About"
import Home from "./Home"
import Navbar from "./Navbar"
import StudentDetail from "./StudentDetail"
import Students from "./Students"
function App(){
  return(
    <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/students' element={<Students/>} />
        <Route
          path='/students/:id'
          element={<StudentDetail/>}
        />
      </Routes>
    </BrowserRouter>
  )
}
export default App