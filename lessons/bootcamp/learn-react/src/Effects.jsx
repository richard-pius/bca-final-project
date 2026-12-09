import { useEffect } from "react";

function One (){
    return(
        useEffect(() => {
            alert("welcome to learning react");
        },[])
    );
}

export default One;