import TaskPage from "./pages/TaskPage";
import UserTable from "./components/UserTable";

import "./App.css";

function App() {
  return (
    <>
      <TaskPage />
      {/* <UserTable /> */}
    </>
  );
}

export default App;

// import { Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// export default function App() {
//   return (
//     <>
//       <Header />

//       <div style={{ padding: 20 }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//     </>
//   );
// }
