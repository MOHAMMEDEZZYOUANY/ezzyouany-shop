export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <select
      className="select-control"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter by category"
    >
      <option value="all">All categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </option>
      ))}
    </select>
  );
}