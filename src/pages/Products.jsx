import { Search } from 'lucide-react'
import { CategoryFilter } from '../components/CategoryFilter'
import { useEffect, useMemo, useState } from 'react'
import { ProductList } from '../components/ProductList'
import { products as productData } from '../data/products'
import { useCart } from '../hooks/useCart'

export function Products() {
  const { addToCart } = useCart()
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todas')

  useEffect(() => {
    const loadProducts = setTimeout(() => {
      setProducts(productData)
    }, 0)

    return () => clearTimeout(loadProducts)
  }, [])

  const categories = useMemo(
    () => ['Todas', ...new Set(products.map((product) => product.category))],
    [products],
  )

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
    const matchesCategory =
      selectedCategory === 'Todas' || product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">Catalogo</p>
        <h1>Productos</h1>
      </div>

      <section className="filters" aria-label="Filtros de productos">
        <label>
          Buscar
          <div className="search-field">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Audifonos, teclado..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </label>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      <ProductList products={filteredProducts} onAddToCart={addToCart} />
    </main>
  )
}
