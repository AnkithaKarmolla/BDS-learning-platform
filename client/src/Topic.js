import { useLocation, useNavigate } from "react-router-dom";

function Topic(){

  const location = useLocation();
  const navigate = useNavigate();

  const unit = location.state?.unit;

  const topics = [
    "Introduction",
    "Development",
    "Anatomy",
    "Clinical Significance",
    "Summary"
  ];

  return(
    <div className="container">
    <div className="card">
      <h2>{unit} Topics</h2>

      {topics.map((t,index)=>(
        <button
          key={index}
          onClick={()=>navigate("/topiccontent",{state:{
            year:location.state.year,
            subject:location.state.subject,
            unit,
            topic:t

          }})}
        >
          {t}
        </button>
      ))}

    </div>
    </div>
  );
}

export default Topic;
