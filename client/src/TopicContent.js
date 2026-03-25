import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function TopicContent(){

  const location = useLocation();
  const { year, subject, unit, topic } = location.state || {};

  const [content, setContent] = useState(null);

  useEffect(() => {

    axios.get(
      `http://127.0.0.1:5000/api/content/${year}/${subject}/${unit}/${topic}`
    )
    .then(res => {
      setContent(res.data);
    })
    .catch(err => {
      console.log(err);
    });

  }, [year, subject, unit, topic]);

  if(!content){
    return <h3>Loading content...</h3>;
  }

  return(
    <div className="container">
      <div className="card">

        <h2>{topic}</h2>

        <h3>Subtopics</h3>
        {content.subtopics?.map((s,i)=>(
          <p key={i}>• {s}</p>
        ))}

        <h3>Methodology</h3>
        <p>{content.methodology}</p>

        <h3>Quick Notes</h3>
        <p>{content.quickNotes}</p>

        <h3>Mind Map</h3>
        <p>{content.mindMap}</p>
        <h3>Notes</h3>

{content.pdfUrl && (
  <iframe
    src={content.pdfUrl}
    width="100%"
    height="600px"
    title="PDF Notes"
  />
)}

      </div>
    </div>
  );
}

export default TopicContent;
