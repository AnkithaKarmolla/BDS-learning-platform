import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Test(){

  const location = useLocation();
  const { year, subject, unit, topic } = location.state || {};

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {

    axios.get(
      `http://127.0.0.1:5000/api/content/${year}/${subject}/${unit}/${topic}`
    )
    .then(res=>{
      setQuestions(res.data.test || []);
    });

  }, [year, subject, unit, topic]);

  const handleOptionChange = (qIndex, option)=>{
    setSelectedAnswers({
      ...selectedAnswers,
      [qIndex]: option
    });
  };

  const handleSubmit = ()=>{
    let correct = 0;

    questions.forEach((q, index)=>{
      if(selectedAnswers[index] === q.answer){
        correct++;
      }
    });

    setScore(correct);
  };

  return(
    <div style={{padding:"30px"}}>

      <h2>Test</h2>

      {questions.map((q,index)=>(
        <div key={index} style={{marginBottom:"20px"}}>
          <p><b>{index+1}. {q.question}</b></p>

          {q.options.map((opt,i)=>(
            <div key={i}>
              <input
                type="radio"
                name={`question-${index}`}
                value={opt}
                onChange={()=>handleOptionChange(index,opt)}
              />
              {opt}
            </div>
          ))}

        </div>
      ))}

      <button onClick={handleSubmit}>Submit Test</button>

      {score !== null && (
        <h3>Your Score: {score} / {questions.length}</h3>
      )}

    </div>
  );
}

export default Test;
