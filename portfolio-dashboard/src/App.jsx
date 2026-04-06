import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Stopwatch from './pages/Stopwatch';
import Counter from './pages/Counter';
import Palindrome from './pages/Palindrome';
import Armstrong from './pages/Armstrong';
import Calculator from './pages/Calculator';
import ThemeDemo from './pages/ThemeDemo';
import Maps from './pages/Maps';
import Weather from './pages/Weather';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <main className="pt-14">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/stopwatch" element={<Stopwatch />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/palindrome" element={<Palindrome />} />
            <Route path="/armstrong" element={<Armstrong />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/theme" element={<ThemeDemo />} />
            <Route path="/maps" element={<Maps />} />
            <Route path="/weather" element={<Weather />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  );
}
