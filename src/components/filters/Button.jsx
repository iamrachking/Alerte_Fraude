export function Button({ styleClass, label, onFilterChange }) {
  return (
    <button type="button" className={styleClass} onClick={onFilterChange}>
      {label}
    </button>
  );
}
