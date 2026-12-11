import { useEffect, useState } from 'react'
import { Spinner } from './components/atoms/Spinner'
import { Pagination } from './components/molecules/Pagination'
import { Carousel } from './components/organisms/Carousel'
import { Footer } from './components/organisms/Footer'
import { Header } from './components/organisms/Header'
import { ProductContainer } from './features/products/components/ProductContainer'
import { getProducts } from './features/products/services/products.service'
import type { ProductsResponse } from './features/products/types'

import type { CategoriesResponse } from './features/categories/types'
import { getCategories } from './features/categories/services/categories.service'
import { CategoryContainer } from './features/categories/components/CategoryContainer'



const pageSize = 10
const catPageSize = 3


function App() {
  //-------------PRODUCTS HOOKS AND EVENTS-----------------------

  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<ProductsResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadProducts() {
      try {
        const data = await getProducts(page, pageSize)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    return () => {
      ignoreResult = true
    }
  }, [page])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  const totalPages = response ? Math.ceil(response.count / response.limit) : 0
  const slides = response?.data.flatMap(({ id, name, imageUrl }) => (
    imageUrl?.trim() ? [{ id, title: name, imageUrl }] : []
  )) ?? []

  //----------CATEGORIES HOOKS AND EVENTS-----------------------------------

  const [catPage, setCatPage] = useState(1)
  const [catResponse, setCatResponse] = useState<CategoriesResponse | null>(null)
  const [catIsLoading, setCatIsLoading] = useState(true)
  const [catHasError, setCatHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadCategories() {
      try {
        const catData = await getCategories(catPage, catPageSize);

        if (!ignoreResult) {
          setCatResponse(catData)
        }
      } catch {
        if (!ignoreResult) {
          setCatHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setCatIsLoading(false)
        }
      }
    }

    void loadCategories()
    return () => {
      ignoreResult = true
    }
  }, [catPage])

  function catChangePage(nextCatPage: number) {
    setCatIsLoading(true)
    setCatHasError(false)
    setCatPage(nextCatPage)
  }

  const catTotalPages = catResponse ? Math.ceil(catResponse.count / catResponse.limit) : 0


  //-----------------------------HTML--------------------------------------
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">

        <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Categorias</h1>

        {catIsLoading && <Spinner label="Cargando categorias…" />}
        {!catIsLoading && catHasError && (
          <p role="alert" className="text-red-700">No se pudieron cargar las categorias.</p>
        )}
        {!catIsLoading && !catHasError && catResponse && (
          catResponse.data.length > 0
            ? (
              <>
                <CategoryContainer categories={catResponse.data} />
              </>
            )
            : <p role="status">No hay categorias para mostrar.</p>
        )}

        <Pagination
          page={catPage}
          totalPages={catTotalPages}
          isLoading={catIsLoading}
          onPageChange={catChangePage}
        />


        <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>

        {isLoading && <Spinner label="Cargando productos…" />}
        {!isLoading && hasError && (
          <p role="alert" className="text-red-700">No se pudieron cargar los productos.</p>
        )}
        {!isLoading && !hasError && response && (
          response.data.length > 0
            ? (
              <>
                <Carousel slides={slides} onSelect={(id) => document.getElementById(`product-${id}`)?.focus()} />
                <ProductContainer products={response.data} />
              </>
            )
            : <p role="status">No hay productos para mostrar.</p>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
