import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Dropdown } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';

const Services = () => {
  const [searchParams] = useSearchParams();
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState('all');
  const [deliveryTime, setDeliveryTime] = useState('all');

  // Mock services data
  const mockServices = [
    {
      id: 1,
      title: 'I will design a modern logo for your business',
      seller: 'Sarah Design',
      sellerLevel: 'Level 2',
      rating: 4.9,
      reviews: 1247,
      price: 25,
      deliveryTime: '2 days',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Best Seller',
      category: 'graphics-design'
    },
    {
      id: 2,
      title: 'I will create a professional website using React',
      seller: 'DevMaster',
      sellerLevel: 'Top Rated',
      rating: 5.0,
      reviews: 892,
      price: 150,
      deliveryTime: '7 days',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Pro',
      category: 'programming-tech'
    },
    {
      id: 3,
      title: 'I will write engaging content for your blog',
      seller: 'ContentPro',
      sellerLevel: 'Level 2',
      rating: 4.8,
      reviews: 634,
      price: 35,
      deliveryTime: '3 days',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Top Rated',
      category: 'writing-translation'
    },
    {
      id: 4,
      title: 'I will create animated explainer videos',
      seller: 'VideoWiz',
      sellerLevel: 'Level 1',
      rating: 4.9,
      reviews: 456,
      price: 85,
      deliveryTime: '5 days',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Rising Talent',
      category: 'video-animation'
    },
    {
      id: 5,
      title: 'I will boost your social media presence',
      seller: 'SocialGuru',
      sellerLevel: 'Top Rated',
      rating: 4.7,
      reviews: 789,
      price: 45,
      deliveryTime: '1 day',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Fast Delivery',
      category: 'digital-marketing'
    },
    {
      id: 6,
      title: 'I will compose original music for your project',
      seller: 'MusicMaker',
      sellerLevel: 'Level 2',
      rating: 4.9,
      reviews: 234,
      price: 120,
      deliveryTime: '10 days',
      image: 'https://via.placeholder.com/300x200',
      badge: 'Pro',
      category: 'music-audio'
    }
  ];

  useEffect(() => {
    setServices(mockServices);
    filterServices(mockServices);
  }, [searchParams]);

  const filterServices = (serviceList) => {
    let filtered = [...serviceList];
    
    const searchQuery = searchParams.get('search');
    const category = searchParams.get('category');
    
    if (searchQuery) {
      filtered = filtered.filter(service =>
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.seller.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (category) {
      filtered = filtered.filter(service => service.category === category);
    }
    
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(service => 
        service.price >= min && (max ? service.price <= max : true)
      );
    }
    
    if (deliveryTime !== 'all') {
      const days = parseInt(deliveryTime);
      filtered = filtered.filter(service => 
        parseInt(service.deliveryTime) <= days
      );
    }
    
    // Sort services
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        // relevance - keep original order
        break;
    }
    
    setFilteredServices(filtered);
  };

  useEffect(() => {
    filterServices(services);
  }, [sortBy, priceRange, deliveryTime]);

  return (
    <div className="py-4">
      <Container>
        <Row>
          {/* Filters Sidebar */}
          <Col lg={3} className="mb-4">
            <Card>
              <Card.Header>
                <h5 className="mb-0">Filters</h5>
              </Card.Header>
              <Card.Body>
                {/* Price Range */}
                <div className="mb-4">
                  <h6>Price Range</h6>
                  <Form.Select 
                    value={priceRange} 
                    onChange={(e) => setPriceRange(e.target.value)}
                  >
                    <option value="all">All Prices</option>
                    <option value="0-25">$0 - $25</option>
                    <option value="25-50">$25 - $50</option>
                    <option value="50-100">$50 - $100</option>
                    <option value="100-200">$100 - $200</option>
                    <option value="200">$200+</option>
                  </Form.Select>
                </div>
                
                {/* Delivery Time */}
                <div className="mb-4">
                  <h6>Delivery Time</h6>
                  <Form.Select 
                    value={deliveryTime} 
                    onChange={(e) => setDeliveryTime(e.target.value)}
                  >
                    <option value="all">Any Time</option>
                    <option value="1">Up to 1 day</option>
                    <option value="3">Up to 3 days</option>
                    <option value="7">Up to 1 week</option>
                  </Form.Select>
                </div>
                
                {/* Seller Level */}
                <div className="mb-4">
                  <h6>Seller Level</h6>
                  <Form.Check type="checkbox" label="Top Rated Seller" className="mb-2" />
                  <Form.Check type="checkbox" label="Level 2" className="mb-2" />
                  <Form.Check type="checkbox" label="Level 1" className="mb-2" />
                  <Form.Check type="checkbox" label="New Seller" />
                </div>
              </Card.Body>
            </Card>
          </Col>
          
          {/* Services List */}
          <Col lg={9}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h4>Services</h4>
                <p className="text-muted">{filteredServices.length} services available</p>
              </div>
              
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" id="sort-dropdown">
                  Sort by: {sortBy === 'relevance' ? 'Relevance' : 
                           sortBy === 'price-low' ? 'Price: Low to High' :
                           sortBy === 'price-high' ? 'Price: High to Low' :
                           sortBy === 'rating' ? 'Rating' : 'Most Reviews'}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setSortBy('relevance')}>Relevance</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('price-low')}>Price: Low to High</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('price-high')}>Price: High to Low</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('rating')}>Best Rating</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('reviews')}>Most Reviews</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            
            {/* Services Grid */}
            <Row>
              {filteredServices.map((service) => (
                <Col lg={4} md={6} className="mb-4" key={service.id}>
                  <Card className="service-card h-100">
                    <div className="position-relative">
                      <Card.Img variant="top" src={service.image} />
                      <Badge bg="success" className="position-absolute top-0 end-0 m-2">
                        {service.badge}
                      </Badge>
                    </div>
                    <Card.Body>
                      <Card.Title className="h6">
                        <Link 
                          to={`/service/${service.id}`} 
                          className="text-decoration-none text-dark"
                        >
                          {service.title}
                        </Link>
                      </Card.Title>
                      
                      <div className="d-flex align-items-center mb-2">
                        <img 
                          src="https://via.placeholder.com/24x24" 
                          alt={service.seller}
                          className="rounded-circle me-2"
                          width="24"
                          height="24"
                        />
                        <div>
                          <small className="text-muted d-block">{service.seller}</small>
                          <Badge bg="secondary" className="small">{service.sellerLevel}</Badge>
                        </div>
                      </div>
                      
                      <div className="d-flex align-items-center mb-2">
                        <div className="text-warning me-1">
                          {'★'.repeat(Math.floor(service.rating))}
                        </div>
                        <small className="text-muted">
                          {service.rating} ({service.reviews})
                        </small>
                      </div>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">
                          <i className="bi bi-clock me-1"></i>
                          {service.deliveryTime}
                        </small>
                        <div className="text-end">
                          <small className="text-muted d-block">Starting at</small>
                          <strong className="text-dark">${service.price}</strong>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
            
            {filteredServices.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-search fs-1 text-muted mb-3"></i>
                <h4>No services found</h4>
                <p className="text-muted">Try adjusting your filters or search terms</p>
              </div>
            )}
            
            {/* Pagination */}
            {filteredServices.length > 0 && (
              <div className="d-flex justify-content-center mt-4">
                <Button variant="outline-primary" className="me-2">Previous</Button>
                <Button variant="primary" className="me-2">1</Button>
                <Button variant="outline-primary" className="me-2">2</Button>
                <Button variant="outline-primary" className="me-2">3</Button>
                <Button variant="outline-primary">Next</Button>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Services;
