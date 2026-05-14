export function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="pill-group" aria-label="Categorias">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`pill ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
