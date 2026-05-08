import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import { Navigate } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path ="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={localStorage.getItem("token") 
          ? <Dashboard />
          : <Navigate to ="/" />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
