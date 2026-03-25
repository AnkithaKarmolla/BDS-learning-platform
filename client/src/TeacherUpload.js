/* <input type="file" />
export default TeacherUpload; */
// function TeacherUpload(){
//   return(
//     <div>
//       <h1>Teacher Upload Page Working</h1>
//     </div>
//   );
// }

// export default TeacherUpload;
import { useState } from "react";
import axios from "axios";

function TeacherUpload(){

  const [formData, setFormData] = useState({
    year:"",
    subject:"",
    unit:"",
    topic:"",
    subtopics:"",
    methodology:"",
    quickNotes:"",
    mindMap:""
  });

  const [pdf, setPdf] = useState(null);
  const [video, setVideo] = useState(null);

  const handleChange = (e)=>{
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      const data = new FormData();

      data.append("year", formData.year);
      data.append("subject", formData.subject);
      data.append("unit", formData.unit);
      data.append("topic", formData.topic);
      data.append("subtopics", JSON.stringify(formData.subtopics.split(",")));
      data.append("methodology", formData.methodology);
      data.append("quickNotes", formData.quickNotes);
      data.append("mindMap", formData.mindMap);

      if(pdf) data.append("pdf", pdf);
      if(video) data.append("video", video);

      await axios.post("http://127.0.0.1:5000/api/content/add", data);

      alert("Content Uploaded Successfully!");

    } catch(error){
      console.log(error);
      alert("Upload Failed");
    }
  };

  return(
    <div style={{padding:"30px"}}>
      <h2>Teacher Upload Content</h2>

      <form onSubmit={handleSubmit}>

        <input name="year" placeholder="Year" onChange={handleChange} /><br/><br/>
        <input name="subject" placeholder="Subject" onChange={handleChange} /><br/><br/>
        <input name="unit" placeholder="Unit" onChange={handleChange} /><br/><br/>
        <input name="topic" placeholder="Topic" onChange={handleChange} /><br/><br/>
        <input name="subtopics" placeholder="Subtopics (comma separated)" onChange={handleChange} /><br/><br/>
        <input name="methodology" placeholder="Methodology" onChange={handleChange} /><br/><br/>
        <input name="quickNotes" placeholder="Quick Notes" onChange={handleChange} /><br/><br/>
        <input name="mindMap" placeholder="Mind Map" onChange={handleChange} /><br/><br/>

        <label>Upload PDF:</label><br/>
        <input type="file" accept="application/pdf" onChange={(e)=>setPdf(e.target.files[0])} /><br/><br/>

        <label>Upload Video:</label><br/>
        <input type="file" accept="video/*" onChange={(e)=>setVideo(e.target.files[0])} /><br/><br/>

        <button type="submit">Upload Content</button>

      </form>
    </div>
  );
}

export default TeacherUpload;
