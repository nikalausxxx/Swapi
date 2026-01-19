import {Routes, Route} from 'react-router-dom'
import Header from './wigets/header/Header'
import Homepage from './pages/Homepage/Homepage.jsx'
import Users from './pages/Users/users'
import UsersDetailsPage from './pages/Users/usersDetails'
import PlanetsPage from './pages/PlanetsPage'
import PlanetsDetailCard from './pages/PlanetsPage/planetsDetailCard'
import Starships from './pages/Starship/starship'
import StarshipsDetailCard from './pages/Starship/starshipDetailCard'
import Footer from './wigets/footer/Footer'
import './index.css'

function App() {
  return (
    <>
      <div className="app">
        <Header/>
        <main className="content">
          <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="/characters" element={<Users/>}/>
            <Route path="/characters/:index" element={<UsersDetailsPage/>}/>
            <Route path="/planets" element={<PlanetsPage/>}/>
            <Route path="/planets/:index" element={<PlanetsDetailCard/>}/>
            <Route path="/ships" element={<Starships/>}/>
            <Route path="/starships/:index" element={<StarshipsDetailCard/>}/>
          </Routes>
        </main>
        <Footer/>
      </div>

    </>
  )
}

export default App