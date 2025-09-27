import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Navbar from './Komponen/Navbar/Navbar';
import Profile from './pages/Profile/Profile';
import Post from './pages/Post/Post';
import Search from './pages/Search/Search';



function App() {
  return (
    <div>
      <Navbar />
      

      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/Profile" element={<Profile />} />

        <Route path="/Post" element={<Post />} />

        <Route path="/Search" element={<Search/>} />
      </Routes>
    </div>



  );
}

export default App;
