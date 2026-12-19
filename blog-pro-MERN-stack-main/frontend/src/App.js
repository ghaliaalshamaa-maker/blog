import Header from "./components/Header/header";
import{ BrowserRouter , Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/forms/Login";
import Signup from "./pages/forms/Register";
import Explore from "./pages/explore/Explore";
import Categories from "./pages/categories/Categories";
import Writers from "./pages/writers/Writers";
import Search from "./pages/search/Search";
function App() {

  return (
    <div className="App">
      <BrowserRouter>
       <Header/>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/explore" element={<Explore/>}/>
        <Route path="/categories" element={<Categories/>}/>
        <Route path="/writers" element={<Writers/>}/>
        <Route path="/search" element={<Search/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
       </Routes>
      </BrowserRouter>
  
    </div>
  );
}

export default App;
