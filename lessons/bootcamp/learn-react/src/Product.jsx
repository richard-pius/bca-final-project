import { useState } from "react"

function Product() {
    const [username, setUsername]=useState("");
    return(
            <>
            <h1>add a new product: </h1>
            <label htmlFor="name">Name: </label>
            <input type="text" htmlFor="name" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="submit" value="show" /> <br />
            <label>Name: {username} </label>
            </>
        );
}

export default Product;