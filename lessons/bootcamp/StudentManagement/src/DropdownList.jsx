function Dropdown({ label, name, data, value, onChange }) {
  return (
    <div>
      {label && <label htmlFor={name}>{label}:</label>}
      <select
        id={name}
        name={name}
        required
        value={value}
        onChange={onChange}
      >
        <option value="" disabled>
          Select {label}
        </option>
        {data.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;
