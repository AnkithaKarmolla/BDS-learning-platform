import { useLocation, useNavigate } from "react-router-dom";

function Subject(){

  const location = useLocation();
  const navigate = useNavigate();

  const year = location.state?.year;

  const subjects = [
    "Anatomy",
    "Physiology",
    "Biochemistry",
    "Dental Materials",
    "Oral Pathology"
  ];

  return(
    <div className="container">
      <div className="card">
      <h2>{year} Subjects</h2>

      {subjects.map((sub,index)=>(
        <button
          key={index}
          onClick={()=>navigate("/units",{state:{year, subject:sub}})}
        >
          {sub}
        </button>
      ))}

    </div>
    </div>
  );
}

export default Subject;
