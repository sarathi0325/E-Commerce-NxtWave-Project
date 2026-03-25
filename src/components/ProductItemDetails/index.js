import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import {useState, useEffect} from 'react'
import './index.css'
import Header from '../Header'
import SimilarProductItem from '../SimilarProductItem'

const ProductItemDetails = props => {
  const [productDetails, setProductDetails] = useState({})
  const [similarProducts, setsimilarProducts] = useState([])
  const [apiStatus, setApiStatus] = useState('INITIAL')
  const [itemQuantity, setitemQuantity] = useState(1)

  const handleAddQuantity = () => {
    setitemQuantity(itemQuantity + 1)
  }

  const handleDecreaseQuantity = () => {
    setitemQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1))
  }

  const {match} = props
  const {params} = match
  const {id} = params

  useEffect(() => {
    const getProducts = async () => {
      setApiStatus('LOADING')
      const jwtToken = Cookies.get('jwt_token')
      const url = `https://apis.ccbp.in/products/${id}`
      const options = {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
        method: 'GET',
      }

      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updatedData = {
          id: data.id,
          imageUrl: data.image_url,
          title: data.title,
          brand: data.brand,
          totalReviews: data.total_reviews,
          rating: data.rating,
          availability: data.availability,
          price: data.price,
          description: data.description,
        }
        const similarProductData = data.similar_products.map(each => ({
          id: each.id,
          imageUrl: each.image_url,
          title: each.title,
          style: each.style,
          price: each.price,
          description: each.description,
          brand: each.brand,
          totalReviews: each.total_reviews,
          rating: each.rating,
          availability: each.availability,
        }))
        setProductDetails(updatedData)
        setsimilarProducts(similarProductData)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    }
    getProducts()
  }, [id])

  const renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
      />
      <h1>Product Not Found</h1>
      <Link to="/products">
        <button type="button">Continue Shopping</button>
      </Link>
    </div>
  )

  const renderSuccess = () => (
    <div className="success-container-bg">
      <div className="specific-product-bg">
        <div className="product-img-container">
          <img alt="product" src={productDetails.imageUrl} />
        </div>
        <div className="specific-product-description">
          <h1>{productDetails.title}</h1>
          <p>{`Rs ${productDetails.price}/- `}</p>
          <div className="rating-and-reviews-container">
            <div className="rating-con">
              <p>{productDetails.rating}</p>
              <img
                alt="star"
                src="https://assets.ccbp.in/frontend/react-js/star-img.png"
              />
            </div>
            <p>{productDetails.totalReviews} Reviews</p>
          </div>
          <p className="desc-text">{productDetails.description}</p>
          <p>Available: {productDetails.availability}</p>
          <p>Brand: {productDetails.brand}</p>
          <hr />
          <div className="add-to-cart-container">
            <div className="inc-or-dec-cart-container">
              <button
                data-testid="minus"
                onClick={handleDecreaseQuantity}
                type="button"
                className="cart-btn"
              >
                <BsDashSquare data-testid="data-testid" />
              </button>
              <p>{itemQuantity}</p>
              <button
                data-testid="plus"
                onClick={handleAddQuantity}
                type="button"
                className="cart-btn"
              >
                <BsPlusSquare />
              </button>
            </div>
            <button className="btn-c" type="button">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
      <div className="similar-products-container">
        <h1>Similar Products</h1>
        <ul className="similar-products-list">
          {similarProducts.map(each => (
            <SimilarProductItem key={each.id} similarItem={each} />
          ))}
        </ul>
      </div>
    </div>
  )

  const renderApp = () => {
    switch (apiStatus) {
      case 'LOADING':
        return renderLoader()
      case 'SUCCESS':
        return renderSuccess()
      case 'FAILURE':
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      {renderApp()}
    </>
  )
}

export default ProductItemDetails
