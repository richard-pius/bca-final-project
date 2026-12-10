function Dropdown(props){
  return(
    <>
    <div>
      <select>
        {props.data.map((courses)=>(
        <option value={courses}>
          {courses}
        </option>
      ))}
      </select>
    </div>
    </>
  );
}

export default Dropdown;