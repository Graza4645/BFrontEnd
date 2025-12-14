import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { DoubleNavbar } from './Navbar/DoubleNavbar';

function App() {
  return (
    <BrowserRouter>
      <DoubleNavbar/>
    </BrowserRouter>
  );
}

export default App;
