import Dropdown from "./DropdownList";

function Parentdrop() {
    const dept=["cs","comerece"]
    const course=["bca","bcom"]
    return (
        <>
        <div>
            <label>Departement: </label>
            <Dropdown data={dept}></Dropdown>
            <label>Course: </label>
            <Dropdown data={course}></Dropdown>
        </div>
        </>
    );
}

export default Parentdrop;