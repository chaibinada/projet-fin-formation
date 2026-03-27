import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom'


function ProductCard({el}) {
  return (

   <Card className="product-card">
  <Card.Img 
    variant="top" 
    src={el?.img} 
    className="product-img"
  />

  <Card.Body>
    <Card.Title className="product-title">
      {el?.name}
    </Card.Title>

    <Card.Text className="product-price">
      Price : {el?.price} TND
    </Card.Text>

    <Link to={`/gallery/${el._id}`} className="link-btn">
      <Button className="btn-view">View</Button>
    </Link>
  </Card.Body>
</Card>

  )
}

export default ProductCard