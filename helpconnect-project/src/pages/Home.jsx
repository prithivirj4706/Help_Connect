import React from 'react';
import { Container, Row, Col, Button, Card, Form, InputGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  const categories = [
    { name: 'Graphics & Design', icon: 'bi-palette', count: '1,200+', color: '#ff6b6b' },
    { name: 'Digital Marketing', icon: 'bi-megaphone', count: '800+', color: '#4ecdc4' },
    { name: 'Writing & Translation', icon: 'bi-pen', count: '950+', color: '#45b7d1' },
    { name: 'Video & Animation', icon: 'bi-camera-video', count: '600+', color: '#f39c12' },
    { name: 'Music & Audio', icon: 'bi-music-note', count: '400+', color: '#e74c3c' },
    { name: 'Programming & Tech', icon: 'bi-code-slash', count: '1,500+', color: '#9b59b6' },
    { name: 'Business', icon: 'bi-briefcase', count: '700+', color: '#2ecc71' },
    { name: 'Lifestyle', icon: 'bi-heart', count: '300+', color: '#e67e22' }
  ];

  const featuredServices = [
    {
      id: 1,
      title: 'I will design a modern logo for your business',
      seller: 'Sarah Design',
      rating: 4.9,
      reviews: 1247,
      price: 25,
      image: 'https://via.placeholder.com/300x200',
      badge: 'Best Seller'
    },
    {
      id: 2,
      title: 'I will create a professional website using React',
      seller: 'DevMaster',
      rating: 5.0,
      reviews: 892,
      price: 150,
      image: 'https://via.placeholder.com/300x200',
      badge: 'Pro'
    },
    {
      id: 3,
      title: 'I will write engaging content for your blog',
      seller: 'ContentPro',
      rating: 4.8,
      reviews: 634,
      price: 35,
      image: 'https://via.placeholder.com/300x200',
      badge: 'Top Rated'
    },
    {
      id: 4,
      title: 'I will create animated explainer videos',
      seller: 'VideoWiz',
      rating: 4.9,
      reviews: 456,
      price: 85,
      image: 'https://via.placeholder.com/300x200',
      badge: 'Rising Talent'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Find the perfect <span className="text-warning">freelance</span> services for your business
              </h1>
              <p className="lead mb-4">
                Millions of people use HelpConnect to turn their ideas into reality. 
                Connect with talented freelancers and get your projects done.
              </p>
              
              <InputGroup className="mb-4" size="lg">
                <Form.Control
                  placeholder="Try 'logo design' or 'website development'"
                  className="border-0"
                />
                <Button variant="success" className="px-4">
                  <i className="bi bi-search me-2"></i>Search
                </Button>
              </InputGroup>
              
              <div className="d-flex gap-3 mb-4">
                <span className="text-light">Popular:</span>
                <Button variant="outline-light" size="sm">Website Design</Button>
                <Button variant="outline-light" size="sm">Logo Design</Button>
                <Button variant="outline-light" size="sm">SEO</Button>
                <Button variant="outline-light" size="sm">WordPress</Button>
              </div>
            </Col>
            <Col lg={6}>
              <img 
                src="https://via.placeholder.com/600x400" 
                alt="Freelance Services" 
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Trusted By Section */}
      <section className="py-4 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col md={3}>
              <p className="mb-0 text-muted fw-bold">Trusted by:</p>
            </Col>
            <Col md={9}>
              <div className="d-flex justify-content-between align-items-center">
                <img src="https://via.placeholder.com/120x40" alt="Facebook" className="img-fluid" />
                <img src="https://via.placeholder.com/120x40" alt="Google" className="img-fluid" />
                <img src="https://via.placeholder.com/120x40" alt="Netflix" className="img-fluid" />
                <img src="https://via.placeholder.com/120x40" alt="P&G" className="img-fluid" />
                <img src="https://via.placeholder.com/120x40" alt="PayPal" className="img-fluid" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Browse by Category</h2>
          <Row>
            {categories.map((category, index) => (
              <Col lg={3} md={4} sm={6} className="mb-4" key={index}>
                <Card className="category-card h-100">
                  <Card.Body>
                    <div className="text-center">
                      <i className={`${category.icon} fs-1 mb-3`} style={{color: category.color}}></i>
                      <h5 className="card-title">{category.name}</h5>
                      <p className="text-muted">{category.count} services available</p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Services */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">Featured Services</h2>
          <Row>
            {featuredServices.map((service) => (
              <Col lg={3} md={6} className="mb-4" key={service.id}>
                <Card className="service-card h-100">
                  <div className="position-relative">
                    <Card.Img variant="top" src={service.image} />
                    <span className="badge bg-success position-absolute top-0 end-0 m-2">
                      {service.badge}
                    </span>
                  </div>
                  <Card.Body>
                    <Card.Title className="h6">{service.title}</Card.Title>
                    <div className="d-flex align-items-center mb-2">
                      <img 
                        src="https://via.placeholder.com/24x24" 
                        alt={service.seller}
                        className="rounded-circle me-2"
                        width="24"
                        height="24"
                      />
                      <small className="text-muted">{service.seller}</small>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <div className="text-warning me-1">
                        {'★'.repeat(Math.floor(service.rating))}
                      </div>
                      <small className="text-muted">
                        {service.rating} ({service.reviews})
                      </small>
                    </div>
                  </Card.Body>
                  <Card.Footer className="bg-white border-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">Starting at</small>
                      <strong className="text-dark">${service.price}</strong>
                    </div>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* New Features Highlight */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">🚀 Exclusive New Features</h2>
          <Row>
            <Col lg={4} md={6} className="mb-4">
              <Card className="feature-highlight ai-matcher-card h-100">
                <Card.Body className="text-center">
                  <i className="bi bi-robot fs-1 mb-3"></i>
                  <h4>AI Skill Matcher</h4>
                  <p>Get matched with the perfect freelancer using our advanced AI algorithm</p>
                  <Button as={Link} to="/ai-matcher" variant="light">Try Now</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <Card className="feature-highlight video-consultation-card h-100">
                <Card.Body className="text-center">
                  <i className="bi bi-camera-video fs-1 mb-3"></i>
                  <h4>Video Consultations</h4>
                  <p>Schedule face-to-face meetings with freelancers before hiring</p>
                  <Button as={Link} to="/video-consultation" variant="light">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <Card className="feature-highlight workspace-card h-100">
                <Card.Body className="text-center">
                  <i className="bi bi-people fs-1 mb-3"></i>
                  <h4>Collaborative Workspace</h4>
                  <p>Work together in real-time with shared documents and tools</p>
                  <Button as={Link} to="/workspace" variant="light">Start Collaborating</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <Row className="mt-4">
            <Col lg={6} md={6} className="mb-4">
              <Card className="feature-highlight assessment-card h-100">
                <Card.Body className="text-center">
                  <i className="bi bi-clipboard-check fs-1 mb-3"></i>
                  <h4>Skill Assessment Tests</h4>
                  <p>Verify freelancer skills with comprehensive testing</p>
                  <Button as={Link} to="/assessment" variant="light">View Tests</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6} md={6} className="mb-4">
              <Card className="feature-highlight progress-card h-100">
                <Card.Body className="text-center">
                  <i className="bi bi-graph-up fs-1 mb-3"></i>
                  <h4>Real-time Progress Tracking</h4>
                  <p>Monitor project progress with live updates and milestones</p>
                  <Button as={Link} to="/progress" variant="light">Track Progress</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">How HelpConnect Works</h2>
          <Row>
            <Col lg={4} className="text-center mb-4">
              <div className="mb-3">
                <i className="bi bi-search fs-1 text-primary"></i>
              </div>
              <h4>1. Find Services</h4>
              <p className="text-muted">
                Browse through millions of services or use our AI matcher to find the perfect freelancer
              </p>
            </Col>
            <Col lg={4} className="text-center mb-4">
              <div className="mb-3">
                <i className="bi bi-chat-dots fs-1 text-success"></i>
              </div>
              <h4>2. Communicate</h4>
              <p className="text-muted">
                Chat with freelancers, schedule video calls, and collaborate in our workspace
              </p>
            </Col>
            <Col lg={4} className="text-center mb-4">
              <div className="mb-3">
                <i className="bi bi-check-circle fs-1 text-warning"></i>
              </div>
              <h4>3. Get Results</h4>
              <p className="text-muted">
                Track progress in real-time and receive high-quality work on time
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
