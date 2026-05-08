
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import authservice from './appwrite/auth';
import { login, logout } from './store/authSlice';
import './App.css'
import { Footer, Header } from './components';
import { Outlet } from 'react-router-dom';

function App() {
  
  const [ loading, setLoading ] = useState(true); 
  const dispatch = useDispatch();

  useEffect(() => { 
    console.log("Checking authentication status...");
    authservice.getCurrentUser()
    .then((userData) => {
      console.log("User data:", userData);
      if(userData){
        console.log("Authenticated user found, logging in...");
        dispatch(login({userData} ))
      }else{
        console.log("No authenticated user found, logging out.");
        dispatch(logout());
      }
    })
    .finally( () => setLoading(false) );
  }, [])
 
  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between
    bg-white">
      <div className="w-full block">
        <Header />
        <main className='p-8'>
         Todo  <Outlet /> 
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App;
