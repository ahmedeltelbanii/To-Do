import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home/Home';
import NavBar from './components/NavBar/NavBar';

function App() {
    // JSX
    return (
      <>
        <NavBar />
        <Home />
      </>
    );
}

export default App;
