import { useState } from "react"
export default function StudentForm(){
    const STUDENT_DATA ={
        name: '',
        group: '',
        curse: '',
    }
    const COURSES ={
        HTML: 'HTML',
        CSS: 'CSS',
        JS: 'JS',
        REACT: 'REACT',
    }
    const [form, setForm] = useState(STUDENT_DATA)
    const handleChange = (event) =>{
        
    }
}