import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Studenttable from "./StudentTables/Studenttable";
import Cratestudents from "./StudentTables/Cratestudents";
import Editstudent from "./StudentTables/Editstudent";
import ViewDetails from "./StudentTables/ViewDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Studenttable />} />
        <Route path="/student/create" element={<Cratestudents />} />
        <Route path="/student/edit/:studentname" element={<Editstudent />} />
        <Route path="/student/view/:studentname" element={<ViewDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
