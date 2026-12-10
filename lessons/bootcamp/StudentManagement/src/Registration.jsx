import Parentdrop from './Parentdrop';

function Registration() {

    return (
        <>
        <form>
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