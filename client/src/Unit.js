import { useLocation, useNavigate } from "react-router-dom";

function Unit(){

  const location = useLocation();
  const navigate = useNavigate();

  const subject = location.state?.subject;

  const units = [
    "Unit 1",
    "Unit 2",
    "Unit 3",
    "Unit 4",
    "Unit 5"
  ];

  return(
    <div className="container">
      <div className="card">
      <h2>{subject} Units</h2>

      {units.map((u,index)=>(
        <button
          key={index}
          onClick={()=>navigate("/topics",{state:{year:location.state.year,subject,unit:u}})}
        >
          {u}
        </button>
      ))}

    </div>
    </div>
  );
}

export default Unit;

