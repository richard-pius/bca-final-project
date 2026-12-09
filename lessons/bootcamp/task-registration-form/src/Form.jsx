import './FormStyle.css'
import { useState } from 'react';

function form(){
    const [username, setUsername, ] = useState("");
    return(
        <>
        <form id="form">
            <h1>Employee Registration Form</h1>
            <div>
                <lable>Title: </lable>
                <input type="radio" /><label>Mr</label>
                <input type="radio" /><label>Mrs</label>
                <input type="radio" /><label>Ms</label>
            </div>
            <div>
                <h4>First Name:</h4>
            </div>
            <div>
                <h4>Last Name:</h4>
            </div>
            <div>
                <h4>Mail Address 1:</h4>
                <input type="text" />
            </div>
            <div>
                <h4>City:</h4>
                <input type="text" />
            </div>
            <div>
                <label for="state">State:</label>
                <select id="state" name="state" required>
                    <option value=""></option>
                    <option value="al">alabama</option>
                    <option value="us">New York</option>
                    <option value="uk">texas</option>
                    <option value="jp">california</option>
                </select>
            </div>
            <div>
                <label for="zip">Zip Code:</label>
                <input type="text" id="zip" htmlFor="name" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div>
                <label> ZipCode: {username} </label>
            </div>
            <div>
                <label for="photo">Uploat Photo:</label>
                <input type="file" id="photo" />
            </div>
            <div>
                <label for="email">Email:</label>
                <input type="email" id="email" />
            </div>
            <div>
                <label for="phone_number">Mobile Number:</label>
                <input type="text" id="phone_number" />
            </div>
            <div>
                <label for="lang">Languages Known:</label>
                <ul>
                    <li>
                        <input type="checkbox" id="lang" /> English
                    </li>
                    <li>
                        <input type="checkbox" /> Spanish
                    </li>
                    <li>
                        <input type="checkbox" /> French
                    </li>
                </ul>
            </div>
            <div>
                <label for="add_info">Additional Information:</label>
                <textarea id="add_info"></textarea>
                <br/>
            </div>
            <div>
                <input type='submit' />
            </div>
            </form>
        </>
    );
}

export default form;