import Form from "./form";

function FormComplete() {
    return (
    <>
        <nav class="navbar">
        <ul class="nav-links">
        <li><a>Home</a></li>
        <li><a>About</a></li>
        <li><a>Contact</a></li>
    </ul>
    </nav>
    <br />
    <Form/>
    <input type="submit" />
    </>
    );
}

export default FormComplete;