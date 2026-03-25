import { useNavigate } from "react-router-dom";
import dentalImg from "./images/teeth.png";
import "./Dashboard.css";

function Dashboard(){

  const navigate = useNavigate();

  return(

    <div className="dashboard-container">

      <div className="dashboard-card">

        <div className="header">

          <img 
            src={dentalImg} 
            alt="Dentistry"
            className="logo-img"
          />

          <h2>BDS Learning Platform</h2>

        </div>


        <div className="content">

          <p>
            <b>Bachelor of Dental Surgery (BDS)</b> is a professional degree in 
            dentistry that focuses on the study of oral health, dental diseases, 
            and treatment methods.
          </p>

          <p>
            The course duration is <b>5 years</b> including 4 years of academic 
            study and 1 year of internship. Students learn subjects like anatomy, 
            dental materials, pathology, oral surgery, orthodontics, and prosthodontics.
          </p>

          <p>
            This platform helps BDS students learn topics, practice tests, attend 
            <b>AI-based viva sessions</b>, and track their progress using badges and scores.
          </p>

        </div>


        <div className="year-selection">

          <h3>Select Your Year</h3>

          <button
            onClick={()=>navigate("/subjects",{state:{year:"First Year"}})}
          >
            First Year
          </button>

          <button
            onClick={()=>navigate("/subjects",{state:{year:"Second Year"}})}
          >
            Second Year
          </button>

          <button
            onClick={()=>navigate("/subjects",{state:{year:"Third Year"}})}
          >
            Third Year
          </button>

          <button
            onClick={()=>navigate("/subjects",{state:{year:"Final Year"}})}
          >
            Final Year
          </button>
          <p>@copyright 2026 BDS_Project Team</p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;