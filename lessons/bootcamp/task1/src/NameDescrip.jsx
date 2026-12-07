// name and description component.
import Category from "./Category";

function NameDescrip(){
    return(
        <div>
            <div>
                <Category />
            </div>
            <div>
                    <lable for="name">Name: </lable>
                    <input type="text" id="name"></input>
            </div>
            <div>
                <label for="description">Description: </label>
                <input type="textbox" id="description"></input>
            </div>
            <div>
                <input type='button' value="save"></input>
            </div>
        </div>
    );
}

export default NameDescrip;