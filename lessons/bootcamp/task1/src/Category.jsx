// category component.

function Category(){
    return(
        <div>
            <div>
                <label for="category">Category: </label>
                <select name="category" id="category">
                    <option value="Electronics">Electronics</option>
                    <option value="Cosmetics">Cosmetics</option>
                </select>
            </div>
        </div>
    );
}

export default Category;