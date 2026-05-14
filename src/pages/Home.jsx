import { ArrowRight, CheckCircle2, Package, ShieldCheck, ShoppingCart } from 'lucide-react'
import { LinkButton } from '../components/ui/Button'

export function Home() {
  return (
    <main className="page home-page">
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">eCommerce con React</p>
          <h1>Mini Tienda funcional</h1>
          <p>
            Explora productos, agrega al carrito, cambia cantidades y revisa el
            resumen final con total dinamico en una experiencia limpia y
            responsive.
          </p>
          <LinkButton to="/products" className="hero-cta">
            Ver productos
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
        </div>

        <div className="hero-preview" aria-label="Resumen visual de la tienda">
          <div className="preview-card product-preview">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
              alt="Smartwatch Active"
            />
            <span className="category">Tecnologia</span>
            <h2>Smartwatch Active</h2>
            <strong>$319.000</strong>
          </div>

          <div className="preview-card mini-summary">
            <div>
              <ShoppingCart size={18} aria-hidden="true" />
              <span>Carrito</span>
            </div>
            <strong>3 items</strong>
            <p>Total estimado: $753.000</p>
          </div>
        </div>
      </section>

      <section className="home-features" aria-label="Caracteristicas">
        <article>
          <Package size={22} aria-hidden="true" />
          <h2>Catalogo claro</h2>
          <p>Productos organizados por categoria, busqueda y filtros rapidos.</p>
        </article>
        <article>
          <ShoppingCart size={22} aria-hidden="true" />
          <h2>Carrito real</h2>
          <p>Cantidades, eliminacion, persistencia local y total dinamico.</p>
        </article>
        <article>
          <ShieldCheck size={22} aria-hidden="true" />
          <h2>Checkout simple</h2>
          <p>Resumen final legible antes de confirmar la compra.</p>
        </article>
      </section>

      <section className="home-strip">
        <CheckCircle2 size={20} aria-hidden="true" />
        <span>React Router, Context, hooks y localStorage funcionando juntos.</span>
      </section>
    </main>
  )
}
