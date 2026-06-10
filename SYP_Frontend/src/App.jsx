// import Landing from "./pages/Landing"
// import Login from "./pages/Login";

// export const App = () => {
//   return (
//     <>
//     <Landing />
//     </>
//   )
// }



// export default App

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;