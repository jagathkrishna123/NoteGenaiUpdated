import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { dummyNotesData } from '../assets/assets'
import { ArrowLeftIcon } from 'lucide-react'

const NoteGenPage = () => {

    const [noteData, setNoteData] = useState({
        _id:"",
        title:"",
        answer:"",
    })
    const {noteId} = useParams()

  const loadExistingNote = async () => {
    const note = dummyNotesData.find(note => note._id === noteId)
    if(note){
        setNoteData(note)
        document.title = note.title
    }
}

useEffect(()=>{
  loadExistingNote()
},[])

  return (
    <div>

  <div className='max-w-7xl mx-auto px-4 py-6'>
    <Link to='/app' className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
      <ArrowLeftIcon className='size-4' /> Back to Dashboard
    </Link>
  </div>

  <div className='max-w-7xl mx-auto px-4 pb-8'>
    <div className='grid lg:grid-cols-12 gap-8'>

      {/* Left Panel - Note Editor */}
      <div></div>

      {/* Right Panel - Note Preview */}
      <div></div>

    </div>
  </div>

</div>

  )
}

export default NoteGenPage