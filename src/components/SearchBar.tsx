export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: '100%', padding: '10px', marginBottom: '1rem',
        border: '1px solid #ccc', borderRadius: '6px', fontSize: '16px'
      }}
    />
  )
}