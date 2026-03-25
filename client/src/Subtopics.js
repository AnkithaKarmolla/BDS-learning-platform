function Subtopics(){

  const subtopics = [
    "Definition",
    "Classification",
    "Structure",
    "Functions",
    "Clinical Importance"
  ];

  return(
    <div className="container">
      <div className="card">
      <h2>Subtopics</h2>

      {subtopics.map((s,index)=>(
        <p key={index}>👉 {s}</p>
      ))}

    </div>
    </div>
  );
}

export default Subtopics;
