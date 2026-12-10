import { useState } from 'react';
import Dropdown from './DropdownList';

function Registration() {
    const departments = [
  'Computer Science',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Commerce',
];

const courses = [
  'BCA',
  'MBA',
  'BBA',
  'B.Com',
  'MCA',
];

  const [department, setDepartment] = useState('');
  const [course, setCourse] = useState('');


    return (
        <>
        <form>
            <div>
                <label for="name">Name: </label>
                <input type="text" id="name"></input>
            </div>
            <div>
               <Dropdown
                label="Department"
                options={departments}
                value={department}
                onChange={setDepartment}
                placeholder="Select Department"
                />
            </div>
            <div>
                <Dropdown
                label="Course"
                options={courses}
                value={course}
                onChange={setCourse}
                placeholder="Select Course"
                />
            </div>
            <div>
                <label for="email">Email: </label>
                <input id="email" type='email'></input>
            </div>
            <div>
                <label for="phoneNo">Phone Number: </label>
                <input id="phoneNo" type='text'></input>
            </div>
            <div>
                <label>
                    <input type="radio" name="gender" value="Male" /> Male
                </label>
                <label>
                    <input type="radio" name="gender" value="Female" /> Female
                </label>
            </div>
            <div>
                <input type='submit'></input>
            </div>
        </form>
        </>
    );
}

export default Registration;