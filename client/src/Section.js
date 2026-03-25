import { useLocation, useNavigate } from "react-router-dom";

function Section(){

 const location = useLocation();
 const navigate = useNavigate();

 const {unit} = location.state;

 return(
  <div>
    <h2>{unit}</h2>

    <button onClick={()=>navigate("/theory")}>
      Theory
    </button>

    <button onClick={()=>navigate("/lab")}>
      Lab
    </button>
  </div>
 );
}

export default Section;
