// import React, { useEffect, useState } from 'react'
// import { Link, useParams } from 'react-router-dom'
// import { dummyNotesData } from '../assets/assets'
// import { ArrowLeftIcon } from 'lucide-react'

// const NoteGenPage = () => {

//     const [noteData, setNoteData] = useState({
//         _id:"",
//         title:"",
//         answer:"",
//     })
//     const {noteId} = useParams()

//   const loadExistingNote = async () => {
//     const note = dummyNotesData.find(note => note._id === noteId)
//     if(note){
//         setNoteData(note)
//         document.title = note.title
//     }
// }

// useEffect(()=>{
//   loadExistingNote()
// },[])

//   return (
//     <div>

//   <div className='max-w-7xl mx-auto px-4 py-6'>
//     <Link to='/app' className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
//       <ArrowLeftIcon className='size-4' /> Back to Dashboard
//     </Link>
//   </div>

//   <div className='max-w-7xl mx-auto px-4 pb-8'>
//     <div className='grid lg:grid-cols-12 gap-8'>

//       {/* Left Panel - Note Editor */}
//       <div></div>

//       {/* Right Panel - Note Preview */}
//       <div></div>

//     </div>
//   </div>

// </div>

//   )
// }

// export default NoteGenPage


import { useState } from "react";
import jsPDF from "jspdf";

const NoteGenPage = () => {
  const [step, setStep] = useState(1);

  const [sections, setSections] = useState([
    { topic: "", answer: "" },
    { topic: "", answer: "" },
    { topic: "", answer: "" },
  ]);

  const handleChange = (index, key, value) => {
    const updated = [...sections];
    updated[index][key] = value;
    setSections(updated);
  };

  const generatePDF = () => {
    const pdf = new jsPDF();
    
    let y = 10;

    sections.forEach((section, index) => {
      pdf.text(`Topic ${index + 1}: ${section.topic}`, 10, y);
      y += 10;
      pdf.text(section.answer, 10, y);
      y += 25;
    });

    pdf.save("notes.pdf");
  };

  return (
    <div className="grid grid-cols-2 gap-6 p-6">

      {/* left form area */}
      <div className="p-4 border rounded-lg">

        <h2 className="text-xl font-semibold mb-4">
          Section {step}
        </h2>

        <input
          className="w-full border p-2 mb-4"
          placeholder="Topic"
          value={sections[step - 1].topic}
          onChange={(e) => handleChange(step - 1, "topic", e.target.value)}
        />

        <textarea
          className="w-full border p-2 h-32"
          placeholder="Answer"
          value={sections[step - 1].answer}
          onChange={(e) => handleChange(step - 1, "answer", e.target.value)}
        />

        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={() => setStep(step - 1)}
            >Previous</button>
          )}

          {step < 3 && (
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded"
              onClick={() => setStep(step + 1)}
            >Next</button>
          )}

          {step === 3 && (
            <button
              className="px-4 py-2 bg-green-600 text-white rounded"
              onClick={generatePDF}
            >Submit</button>
          )}
        </div>

      </div>

      {/* right preview */}
      <div className="p-4 border rounded-lg">

        <h2 className="text-xl font-semibold mb-4">Preview</h2>

        {sections.map((section, i) => (
          <div key={i} className="mb-6">
            <h3 className="font-semibold text-lg">Topic: {section.topic}</h3>
            <p className="text-slate-600">{section.answer}</p>
          </div>
        ))}

        <button
          onClick={generatePDF}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Download PDF
        </button>
      </div>

    </div>
  );
};

export default NoteGenPage;
