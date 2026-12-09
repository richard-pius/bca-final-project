import { useState } from 'react'

function Counter() {
    const [count, setCount ] = useState(0);
    return (
        <>
        <h2>Number of clicks: {count} </h2>
        <button onClick={() => setCount(count + 1)}>
            Increase the number of clicks
        </button>
        <br />
        <button onClick={() => setCount(count - 1)}>
            Decrease the number of clicks
        </button>
        </>

    );
}

export default Counter;