import React from 'react'
import { Form, Button } from 'react-bootstrap'
import { useState } from 'react'

function EditEntry({entry, handleClose, handleUpdateEntry}) {
   const [title, setTitle] = useState(entry.title)
         const [content, setContent] = useState(entry.content)
  return (
    <div>
     <div className='journal-form'>
         <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Title</Form.Label>
        <Form.Control type="text" placeholder="Give your work a name!" value={title} onChange={(e)=>setTitle(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Entry</Form.Label>
        <Form.Control as="textarea" rows={3} value={content} 
        onChange={(e)=>setContent(e.target.value)} />
      </Form.Group>
    </Form>
    <Button onClick={handleClose}>Cancel</Button>
    <Button onClick={()=>handleUpdateEntry(title, content)}>Save!</Button>
      
    </div>
    </div>
  )
}

export default EditEntry
