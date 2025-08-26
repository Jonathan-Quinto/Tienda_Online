import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Heart, Star, Filter, ChevronDown, User, Menu, X, Plus, Minus, Trash2, ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';

// Estilos CSS inline
const styles = {
  // Layout principal
  container: {
    minHeight: '100vh',
    backgroundColor: '#ffffff',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  
  // Header
  header: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
  },
  headerContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent'
  },
  searchContainer: {
    position: 'relative',
    flex: 1,
    maxWidth: '500px',
    margin: '0 2rem'
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 3rem',
    border: '2px solid #e5e7eb',
    borderRadius: '50px',
    fontSize: '0.875rem',
    transition: 'border-color 0.2s',
    outline: 'none'
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  
  // Navigation
  nav: {
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e5e7eb'
  },
  navContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2rem'
  },
  navLink: {
    padding: '1rem 0.5rem',
    color: '#6b7280',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.2s',
    borderBottom: '2px solid transparent',
    cursor: 'pointer'
  },
  navLinkActive: {
    color: '#667eea',
    borderBottomColor: '#667eea'
  },
  
  // Main content
  main: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  
  // Hero section
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '1rem',
    padding: '3rem 2rem',
    textAlign: 'center',
    color: 'white',
    marginBottom: '3rem'
  },
  
  // Filters
  filtersContainer: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    alignItems: 'center'
  },
  filterSelect: {
    padding: '0.5rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    backgroundColor: 'white',
    cursor: 'pointer'
  },
  
  // Products grid
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: '1rem',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #f3f4f6'
  },
  productImage: {
    width: '100%',
    height: '200px',
    backgroundColor: '#f3f4f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  productInfo: {
    padding: '1.25rem'
  },
  productTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#111827'
  },
  productPrice: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: '0.75rem'
  },
  
  // Buttons
  button: {
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.875rem',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem'
  },
  buttonPrimary: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white'
  },
  buttonSecondary: {
    backgroundColor: '#f3f4f6',
    color: '#374151'
  },
  buttonDanger: {
    backgroundColor: '#ef4444',
    color: 'white'
  },
  
  // Cart
  cartSidebar: {
    position: 'fixed',
    top: 0,
    right: 0,
    height: '100vh',
    width: '400px',
    backgroundColor: 'white',
    boxShadow: '-4px 0 6px -1px rgba(0, 0, 0, 0.1)',
    transform: 'translateX(100%)',
    transition: 'transform 0.3s ease',
    zIndex: 100,
    overflow: 'auto'
  },
  cartSidebarOpen: {
    transform: 'translateX(0)'
  },
  cartOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 99
  },
  
  // Product details modal
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '1rem',
    maxWidth: '800px',
    width: '90%',
    maxHeight: '90%',
    overflow: 'auto',
    padding: '2rem'
  },
  
  // Utilities
  flex: {
    display: 'flex',
    alignItems: 'center'
  },
  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  textCenter: {
    textAlign: 'center'
  }
};

const TiendaCliente = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');
  const [ordenamiento, setOrdenamiento] = useState('nombre');
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [loading, setLoading] = useState(false);

  const API_BASE = 'http://localhost:8080/api';

  // Cargar datos iniciales
  useEffect(() => {
    cargarProductos();
    cargarCategorias();
  }, []);

  const cargarProductos = async () => {
    try {
      const response = await fetch(`${API_BASE}/productos`);
      const data = await response.json();
      setProductos(data.filter(p => p.activo));
    } catch (error) {
      console.error('Error al cargar productos:', error);
    }
  };

  const cargarCategorias = async () => {
    try {
      const response = await fetch(`${API_BASE}/categorias`);
      const data = await response.json();
      setCategorias(data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  // Funciones del carrito
  const agregarAlCarrito = (producto, cantidadParam = 1) => {
    const itemExistente = carrito.find(item => item.id === producto.id);
    if (itemExistente) {
      setCarrito(carrito.map(item => 
        item.id === producto.id 
          ? { ...item, cantidad: Math.min(item.cantidad + cantidadParam, producto.stock) }
          : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: cantidadParam }]);
    }
    setCantidad(1);
  };

  const removerDelCarrito = (productoId) => {
    setCarrito(carrito.filter(item => item.id !== productoId));
  };

  const actualizarCantidad = (productoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      removerDelCarrito(productoId);
    } else {
      setCarrito(carrito.map(item =>
        item.id === productoId
          ? { ...item, cantidad: nuevaCantidad }
          : item
      ));
    }
  };

  const calcularSubtotal = () => {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  const calcularImpuestos = () => {
    return calcularSubtotal() * 0.15;
  };

  const calcularTotal = () => {
    return calcularSubtotal() + calcularImpuestos();
  };

  const toggleFavorito = (productoId) => {
    if (favoritos.includes(productoId)) {
      setFavoritos(favoritos.filter(id => id !== productoId));
    } else {
      setFavoritos([...favoritos, productoId]);
    }
  };

  // Filtrar y ordenar productos
  const productosFiltrados = productos
    .filter(producto => {
      const coincideNombre = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCategoria = categoriaFiltro === '' || producto.categoriaId?.toString() === categoriaFiltro;
      return coincideNombre && coincideCategoria;
    })
    .sort((a, b) => {
      switch (ordenamiento) {
        case 'precio_asc':
          return (a.precio || 0) - (b.precio || 0);
        case 'precio_desc':
          return (b.precio || 0) - (a.precio || 0);
        case 'nombre':
          return a.nombre.localeCompare(b.nombre);
        default:
          return 0;
      }
    });

  const procesarCompra = async () => {
    if (carrito.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    setLoading(true);
    try {
      const ventaRequest = {
        clienteId: null,
        descuento: 0,
        impuestos: calcularImpuestos(),
        metodoPago: 'TARJETA',
        notas: 'Compra en línea',
        items: carrito.map(item => ({
          productoId: item.id,
          cantidad: item.cantidad
        }))
      };

      const response = await fetch(`${API_BASE}/ventas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ventaRequest)
      });

      if (response.ok) {
        const nuevaVenta = await response.json();
        alert(`¡Compra realizada exitosamente! Número de orden: ${nuevaVenta.numeroVenta}`);
        setCarrito([]);
        setCarritoAbierto(false);
        cargarProductos();
      } else {
        alert('Error al procesar la compra');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al procesar la compra');
    } finally {
      setLoading(false);
    }
  };

  // Componente ProductCard
  const ProductCard = ({ producto }) => (
    <div 
      style={styles.productCard}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={styles.productImage} onClick={() => setProductoSeleccionado(producto)}>
        {producto.imagenUrl ? (
          <img 
            src={producto.imagenUrl} 
            alt={producto.nombre}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        ) : (
          <div style={{fontSize: '3rem', color: '#d1d5db'}}>📦</div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorito(producto.id);
          }}
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            borderRadius: '50%',
            width: '2.5rem',
            height: '2.5rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Heart 
            size={16} 
            fill={favoritos.includes(producto.id) ? '#ef4444' : 'none'}
            color={favoritos.includes(producto.id) ? '#ef4444' : '#6b7280'}
          />
        </button>
      </div>
      
      <div style={styles.productInfo}>
        <div style={styles.flex}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} fill="#fbbf24" color="#fbbf24" />
          ))}
          <span style={{marginLeft: '0.5rem', fontSize: '0.875rem', color: '#6b7280'}}>4.8 (24)</span>
        </div>
        
        <h3 style={styles.productTitle}>{producto.nombre}</h3>
        <p style={{color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.75rem'}}>
          {producto.descripcion?.substring(0, 80)}...
        </p>
        <div style={{...styles.flexBetween, marginBottom: '1rem'}}>
          <span style={styles.productPrice}>${producto.precio?.toFixed(2) || '0.00'}</span>
          <span style={{
            fontSize: '0.875rem',
            color: producto.stock > 10 ? '#059669' : producto.stock > 0 ? '#d97706' : '#dc2626',
            fontWeight: '500'
          }}>
            {producto.stock > 10 ? 'En stock' : producto.stock > 0 ? `Solo ${producto.stock} disponibles` : 'Agotado'}
          </span>
        </div>
        
        <button
          onClick={() => agregarAlCarrito(producto)}
          disabled={producto.stock <= 0}
          style={{
            ...styles.button,
            ...styles.buttonPrimary,
            width: '100%',
            opacity: producto.stock <= 0 ? 0.5 : 1,
            cursor: producto.stock <= 0 ? 'not-allowed' : 'pointer'
          }}
        >
          <ShoppingCart size={16} />
          {producto.stock <= 0 ? 'Agotado' : 'Agregar al carrito'}
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>TiendaOnline</h1>
          
          <div style={styles.searchContainer}>
            <Search style={{position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af'}} size={20} />
            <input
              type="text"
              placeholder="Buscar productos..."
              style={styles.searchInput}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>
          
          <div style={styles.headerActions}>
            <button style={{background: 'none', border: 'none', cursor: 'pointer'}}>
              <User size={24} color="#6b7280" />
            </button>
            <button 
              onClick={() => setCarritoAbierto(true)}
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                position: 'relative'
              }}
            >
              <ShoppingCart size={18} />
              Carrito ({carrito.length})
              {carrito.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {carrito.reduce((total, item) => total + item.cantidad, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <a href="#" style={{...styles.navLink, ...styles.navLinkActive}}>Todos los productos</a>
          <a href="#" style={styles.navLink}>Ofertas</a>
          <a href="#" style={styles.navLink}>Novedades</a>
          <a href="#" style={styles.navLink}>Más vendidos</a>
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Hero Section */}
        <div style={styles.hero}>
          <h2 style={{fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem'}}>
            Encuentra todo lo que necesitas
          </h2>
          <p style={{fontSize: '1.25rem', marginBottom: '2rem'}}>
            Productos de calidad con envío gratuito en compras superiores a $50
          </p>
          <div style={{...styles.flex, justifyContent: 'center', gap: '2rem', fontSize: '0.875rem'}}>
            <div style={styles.flex}>
              <Shield size={16} style={{marginRight: '0.5rem'}} />
              Garantía de calidad
            </div>
            <div style={styles.flex}>
              <Truck size={16} style={{marginRight: '0.5rem'}} />
              Envío rápido
            </div>
            <div style={styles.flex}>
              <RotateCcw size={16} style={{marginRight: '0.5rem'}} />
              30 días de devolución
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={styles.filtersContainer}>
          <div style={styles.flex}>
            <Filter size={16} style={{marginRight: '0.5rem'}} />
            <span style={{fontWeight: '500'}}>Filtros:</span>
          </div>
          
          <select
            style={styles.filterSelect}
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {categorias.map(categoria => (
              <option key={categoria.id} value={categoria.id}>{categoria.nombre}</option>
            ))}
          </select>
          
          <select
            style={styles.filterSelect}
            value={ordenamiento}
            onChange={(e) => setOrdenamiento(e.target.value)}
          >
            <option value="nombre">Ordenar por nombre</option>
            <option value="precio_asc">Precio: menor a mayor</option>
            <option value="precio_desc">Precio: mayor a menor</option>
          </select>
          
          <span style={{marginLeft: 'auto', color: '#6b7280', fontSize: '0.875rem'}}>
            {productosFiltrados.length} productos encontrados
          </span>
        </div>

        {/* Products Grid */}
        <div style={styles.productsGrid}>
          {productosFiltrados.map(producto => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>

        {productosFiltrados.length === 0 && (
          <div style={{...styles.textCenter, padding: '3rem', color: '#6b7280'}}>
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🔍</div>
            <h3 style={{fontSize: '1.25rem', marginBottom: '0.5rem'}}>No se encontraron productos</h3>
            <p>Intenta ajustar los filtros o buscar otro término.</p>
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {carritoAbierto && <div style={styles.cartOverlay} onClick={() => setCarritoAbierto(false)} />}
      <div style={{
        ...styles.cartSidebar,
        ...(carritoAbierto ? styles.cartSidebarOpen : {})
      }}>
        <div style={{padding: '1.5rem', borderBottom: '1px solid #e5e7eb'}}>
          <div style={styles.flexBetween}>
            <h2 style={{fontSize: '1.25rem', fontWeight: '600', margin: 0}}>
              Carrito de compras ({carrito.length})
            </h2>
            <button
              onClick={() => setCarritoAbierto(false)}
              style={{background: 'none', border: 'none', cursor: 'pointer'}}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div style={{padding: '1.5rem', flex: 1}}>
          {carrito.length === 0 ? (
            <div style={styles.textCenter}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🛒</div>
              <p style={{color: '#6b7280'}}>Tu carrito está vacío</p>
            </div>
          ) : (
            <div>
              {carrito.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '0.5rem',
                    flexShrink: 0
                  }}>
                    {item.imagenUrl && (
                      <img 
                        src={item.imagenUrl} 
                        alt={item.nombre}
                        style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.5rem'}}
                      />
                    )}
                  </div>
                  <div style={{flex: 1}}>
                    <h4 style={{fontWeight: '500', marginBottom: '0.25rem'}}>{item.nombre}</h4>
                    <p style={{color: '#059669', fontWeight: '600', marginBottom: '0.5rem'}}>
                      ${item.precio?.toFixed(2) || '0.00'}
                    </p>
                    <div style={styles.flex}>
                      <button
                        onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                        style={{
                          width: '28px',
                          height: '28px',
                          border: '1px solid #d1d5db',
                          backgroundColor: 'white',
                          borderRadius: '0.25rem',
                          cursor: 'pointer'
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{margin: '0 0.75rem', fontWeight: '500'}}>{item.cantidad}</span>
                      <button
                        onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                        disabled={item.cantidad >= item.stock}
                        style={{
                          width: '28px',
                          height: '28px',
                          border: '1px solid #d1d5db',
                          backgroundColor: 'white',
                          borderRadius: '0.25rem',
                          cursor: 'pointer',
                          opacity: item.cantidad >= item.stock ? 0.5 : 1
                        }}
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => removerDelCarrito(item.id)}
                        style={{
                          marginLeft: 'auto',
                          background: 'none',
                          border: 'none',
                          color: '#ef4444',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {carrito.length > 0 && (
          <div style={{padding: '1.5rem', borderTop: '1px solid #e5e7eb'}}>
            <div style={{marginBottom: '1rem'}}>
              <div style={styles.flexBetween}>
                <span>Subtotal:</span>
                <span>${calcularSubtotal().toFixed(2)}</span>
              </div>
              <div style={styles.flexBetween}>
                <span>Impuestos:</span>
                <span>${calcularImpuestos().toFixed(2)}</span>
              </div>
              <div style={{...styles.flexBetween, fontWeight: 'bold', fontSize: '1.125rem', borderTop: '1px solid #e5e7eb', paddingTop: '0.5rem', marginTop: '0.5rem'}}>
                <span>Total:</span>
                <span>${calcularTotal().toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={procesarCompra}
              disabled={loading}
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                width: '100%',
                padding: '0.75rem',
                fontSize: '1rem',
                opacity: loading ? 0.5 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Procesando...' : (
                <>
                  Finalizar compra
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {productoSeleccionado && (
        <div style={styles.modal} onClick={() => setProductoSeleccionado(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.flexBetween}>
              <h2 style={{fontSize: '1.5rem', fontWeight: '600', margin: 0}}>
                Detalles del producto
              </h2>
              <button
                onClick={() => setProductoSeleccionado(null)}
                style={{background: 'none', border: 'none', cursor: 'pointer'}}
              >
                <X size={24} />
              </button>
            </div>
            
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem'}}>
              <div>
                <div style={{
                  width: '100%',
                  height: '300px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  {productoSeleccionado.imagenUrl ? (
                    <img 
                      src={productoSeleccionado.imagenUrl} 
                      alt={productoSeleccionado.nombre}
                      style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.5rem'}}
                    />
                  ) : (
                    <div style={{fontSize: '4rem', color: '#d1d5db'}}>📦</div>
                  )}
                </div>
              </div>
              
              <div>
                <div style={styles.flex}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                  ))}
                  <span style={{marginLeft: '0.5rem', color: '#6b7280'}}>4.8 (24 reseñas)</span>
                </div>
                
                <h3 style={{fontSize: '1.5rem', fontWeight: '600', margin: '1rem 0'}}>{productoSeleccionado.nombre}</h3>
                <p style={{color: '#6b7280', marginBottom: '1rem', lineHeight: '1.6'}}>
                  {productoSeleccionado.descripcion || 'Descripción no disponible'}
                </p>
                
                <div style={{marginBottom: '1rem'}}>
                  <span style={{fontSize: '2rem', fontWeight: 'bold', color: '#059669'}}>
                    ${productoSeleccionado.precio?.toFixed(2) || '0.00'}
                  </span>
                </div>
                
                <div style={{marginBottom: '1.5rem'}}>
                  <p style={{fontWeight: '500', marginBottom: '0.5rem'}}>Disponibilidad:</p>
                  <span style={{
                    color: productoSeleccionado.stock > 10 ? '#059669' : productoSeleccionado.stock > 0 ? '#d97706' : '#dc2626',
                    fontWeight: '500'
                  }}>
                    {productoSeleccionado.stock > 10 
                      ? `${productoSeleccionado.stock} en stock` 
                      : productoSeleccionado.stock > 0 
                      ? `Solo ${productoSeleccionado.stock} disponibles` 
                      : 'Agotado'}
                  </span>
                </div>
                
                <div style={{marginBottom: '1.5rem'}}>
                  <p style={{fontWeight: '500', marginBottom: '0.5rem'}}>Cantidad:</p>
                  <div style={styles.flex}>
                    <button
                      onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                      style={{
                        width: '40px',
                        height: '40px',
                        border: '1px solid #d1d5db',
                        backgroundColor: 'white',
                        borderRadius: '0.25rem',
                        cursor: 'pointer'
                      }}
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={productoSeleccionado.stock}
                      value={cantidad}
                      onChange={(e) => setCantidad(Math.min(productoSeleccionado.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                      style={{
                        width: '80px',
                        textAlign: 'center',
                        border: '1px solid #d1d5db',
                        borderLeft: 'none',
                        borderRight: 'none',
                        height: '40px'
                      }}
                    />
                    <button
                      onClick={() => setCantidad(Math.min(productoSeleccionado.stock, cantidad + 1))}
                      disabled={cantidad >= productoSeleccionado.stock}
                      style={{
                        width: '40px',
                        height: '40px',
                        border: '1px solid #d1d5db',
                        backgroundColor: 'white',
                        borderRadius: '0.25rem',
                        cursor: 'pointer',
                        opacity: cantidad >= productoSeleccionado.stock ? 0.5 : 1
                      }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                
                <div style={{display: 'flex', gap: '1rem'}}>
                  <button
                    onClick={() => {
                      agregarAlCarrito(productoSeleccionado, cantidad);
                      setProductoSeleccionado(null);
                    }}
                    disabled={productoSeleccionado.stock <= 0}
                    style={{
                      ...styles.button,
                      ...styles.buttonPrimary,
                      flex: 1,
                      opacity: productoSeleccionado.stock <= 0 ? 0.5 : 1,
                      cursor: productoSeleccionado.stock <= 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <ShoppingCart size={16} />
                    Agregar al carrito
                  </button>
                  
                  <button
                    onClick={() => toggleFavorito(productoSeleccionado.id)}
                    style={{
                      ...styles.button,
                      ...styles.buttonSecondary,
                      width: '48px'
                    }}
                  >
                    <Heart 
                      size={16} 
                      fill={favoritos.includes(productoSeleccionado.id) ? '#ef4444' : 'none'}
                      color={favoritos.includes(productoSeleccionado.id) ? '#ef4444' : '#6b7280'}
                    />
                  </button>
                </div>
                
                <div style={{marginTop: '2rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                  <h4 style={{fontWeight: '600', marginBottom: '0.5rem'}}>Información adicional:</h4>
                  <ul style={{margin: 0, paddingLeft: '1rem', color: '#6b7280'}}>
                    <li>Envío gratuito en compras superiores a $50</li>
                    <li>Garantía de satisfacción de 30 días</li>
                    <li>Soporte al cliente 24/7</li>
                    <li>Producto original con garantía del fabricante</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TiendaCliente;