export default function InputField({ label, name, value, onChange, type = "text", placeholder }) {
  return (
    <div className="input-group" style={{ marginBottom: '10px' }}>
      <label style={{ display: 'block', fontWeight: 'bold' }}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
      />
    </div>
  );
}