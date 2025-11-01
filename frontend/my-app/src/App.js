import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './compoenent/LoginPage';
import DashboardPage from './compoenent/DashboardPage';
import BookingHistory from './compoenent/BookingHistory';
function App() {
  
  return (
   <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route path='/booking-history' element={<BookingHistory />} />
        <Route path='/dashboard' element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
   </>
  );
}

export default App;
