import 'bootstrap/dist/css/bootstrap.min.css';
import Register from './Component/Register';
import {BrowserRouter,Routes,Route}from "react-router-dom";
import Login from './Component/Login';
import HOME from './Component/Home';
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/register" element={<Register></Register>}></Route>
      <Route path="/"element={<Login></Login>}></Route>
      <Route path="/home" element={<HOME></HOME>}></Route>
          </Routes>
    </BrowserRouter>
 
  );
}

export default App;
