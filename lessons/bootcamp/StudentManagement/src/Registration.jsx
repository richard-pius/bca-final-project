import { useState } from 'react';
import Parentdrop from './Parentdrop';

function Registration() {
    const [addStudent, setAddStudent] = useState({Name: "", Email:"", Age: ""})

    return (
        <>
        <form post="http://localhost:7224/api/students">
            <div>
                <label for="name">Name: </label>
                <input type="text" id="name"></input>
            </div>
            <div>
               <Parentdrop />
            </div>
            <div>
                <label for="email">Email: </label>
                <input id="email" type='email'></input>
            </div>
            <div>
                <label for="phoneno">Phone No: </label>
                <input id='phoneno' type='text' />
            </div>
        </form>
        </>
    );
}

export default Registration;