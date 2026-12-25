import Header from "./components/Header/header";
import{ BrowserRouter , Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/forms/Login";
import Signup from "./pages/forms/Register";
import Explore from "./pages/explore/Explore";
import Search from "./pages/search/Search";
import CreatePost from "./pages/create-post/CreatePost";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Postdetails from "./components/postDetails/Postdetails";
function App() {

  return (
    <div className="App">
      <BrowserRouter>
       <Header/>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/explore" element={<Explore/>}/>
        <Route path="/create-post" element={<CreatePost/>}/>
          <Route path="/postDetails/:id" element={<Postdetails/>}/>
        <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
        <Route path="/search" element={<Search/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
       </Routes>
      </BrowserRouter>
  
    </div>
  );
}

export default App;
