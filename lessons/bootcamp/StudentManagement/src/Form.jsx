import Registration from "./Registration";
import Footer from "./Footer";

function Form() {
    return (
        <form style={{display: 'flex',flexDirection: 'column',alignItems: 'center',gap: '1rem',}}>
        <Registration />
        <Footer />
      </form>
    );
}

export default Form;