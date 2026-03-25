import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Subject from "./Subject";
import TopicContent from "./TopicContent";
import Unit from "./Unit";
import Subtopics from "./Subtopics";
import Topic from "./Topic";
import Methodology from "./Methodology";
import QuickNotes from "./QuickNotes";
import MindMap from "./MindMap";
import Practice from "./Practice";
import Test from "./Test";
import TeacherUpload from "./TeacherUpload";






function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/subjects" element={<Subject/>}/>
        <Route path="/topiccontent" element={<TopicContent/>}/>
        <Route path="/units" element={<Unit/>}/>
        <Route path="/subtopics" element={<Subtopics/>}/>
        <Route path="/topics" element={<Topic/>}/>
        <Route path="/methodology" element={<Methodology/>}/>
        <Route path="/quicknotes" element={<QuickNotes/>}/>
        <Route path="/mindmap" element={<MindMap/>}/>
        <Route path="/practice" element={<Practice/>}/>
        <Route path="/test" element={<Test/>}/>
        <Route path="/teacher-upload" element={<TeacherUpload />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
