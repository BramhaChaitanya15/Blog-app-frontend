import 'bootstrap/dist/css/bootstrap.min.css';
import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';
import AddPost from './components/AddPost';
import Privateroute from './components/Privateroute';
import UserProvider from './context/UserProvider';
import './index.css';
import About from './pages/About';
import Categories from './pages/Categories';
import Home from './pages/Home';
import Login from './pages/login';
import NewFeed from './pages/NewFeed';
import PostPage from './pages/PostPage';
import Services from './pages/Services';
import Signup from './pages/Signup';
import UpdateBlog from './pages/UpdateBlog';
import Dashboard from './pages/user/Dashboard';
import ProfileInfo from './pages/user/ProfileInfo';

function App() {

  const location = useLocation();
  // New state to track the animation direction
  const [direction, setDirection] = useState(1);

  return (
    <UserProvider>
      <AnimatePresence mode="wait" custom={direction}>
        <ToastContainer />
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/about' element={<About />} />
          <Route path='/services' element={<Services />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/feed' element={<NewFeed />} />
          <Route path='/post/:postId' element={<PostPage />} />
          <Route path="/categories/:categoryId" element={<Categories />} />
          <Route path='/user' element={<Privateroute />}>
            <Route path='dashboard' element={<Dashboard />} />
            <Route path='profile-info' element={<ProfileInfo />} />
            <Route path='add-post' element={<AddPost />} />
            <Route path="update-blog/:postId" element={<UpdateBlog />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </UserProvider>
  );
}

export default App;
