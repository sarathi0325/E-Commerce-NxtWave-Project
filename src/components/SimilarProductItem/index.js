import {Link} from 'react-router-dom'
import './index.css'

const SimilarProductItem = props => {
  const {similarItem} = props
  const {id, imageUrl, title, price, brand, rating} = similarItem

  return (
    <Link to={`/products/${id}`}>
      <li className="each-similar-item">
        <div className="similar-item-img-con">
          <img alt={`similar product ${title}`} src={imageUrl} />
        </div>
        <div className="similar-item-description">
          <h1>{title}</h1>
          <p>by {brand}</p>
          <div className="price-rating-similar-item">
            <h1>Rs {price}/-</h1>
            <div className="rating-con">
              <span>{rating}</span>
              <img
                alt="star"
                src="https://assets.ccbp.in/frontend/react-js/star-img.png"
              />
            </div>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default SimilarProductItem
