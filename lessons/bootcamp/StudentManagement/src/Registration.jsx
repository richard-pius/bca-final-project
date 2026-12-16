import { useState } from 'react';
import Dropdown from './DropdownList';
import { addstudent } from '../service/allAPI';

const depts = ['CS', 'IT', 'MECH', 'CIVIL', 'EEE', 'ECE'];
const courses = ['B.Tech', 'M.Tech', 'MBA', 'MCA', 'BBA', 'BCA'];

const handlesubmit = async(e) => {
    e.preventDefault()
    const {Name, Email, Age } = addStudent
    const result = await addstudent(addStudent)

    if(result.status >= 200 && result.status <= 300) {
        alert('insert successfully')
    }
    else {
        alert("failed to add")
    }
    setAddStudent({Name: "", Email: "", Age: ""})
}

function Registration() {
    const [addStudent, setAddStudent] = useState({
        Name: '',
        Email: '',
        Age: '',
        Department: '',
        Course: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...addStudent,
            Age: Number(addStudent.Age),
        };

        try {
            const response = await fetch('http://localhost:7224/api/student', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
});


            if (response.ok) {
                alert('Student registered successfully!');
                setAddStudent({
                    Name: '',
                    Email: '',
                    Age: '',
                    Department: '',
                    Course: '',
                });
            } else {
                alert('Failed to register student.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={addStudent.Name}
                    onChange={(e) => setAddStudent({ ...addStudent, Name: e.target.value })}
                />
                <br />

                <Dropdown
                    label="Department"
                    name="Department"
                    data={depts}
                    value={addStudent.Department}
                    onChange={(e) => setAddStudent({ ...addStudent, Department: e.target.value })}
                />
                <br />

                <Dropdown
                    label="Course"
                    name="Course"
                    data={courses}
                    value={addStudent.Course}
                    onChange={(e) => setAddStudent({ ...addStudent, Course: e.target.value })}
                />
                <br />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={addStudent.Email}
                    onChange={(e) => setAddStudent({ ...addStudent, Email: e.target.value })}
                />
                <br />

                <label htmlFor="Age">Age:</label>
                <input
                    type="number"
                    id="Age"
                    name="Age"
                    required
                    value={addStudent.Age}
                    onChange={(e) => setAddStudent({ ...addStudent, Age: e.target.value })}
                />
                <br />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Registration;
