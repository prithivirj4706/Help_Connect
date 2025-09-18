import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Tab, Tabs, Form, Modal } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const ServiceDetail = () => {
  const { id } = useParams();
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('basic');

  // Mock service data
  const service = {
    id: 1,
    title: 'I will design a modern logo for your business',
    seller: {
      name: 'Sarah Design',
      avatar: 'https://via.placeholder.com/80x80',
      level: 'Level 2 Seller',
      rating: 4.9,
      reviews: 1247,
      responseTime: '1 hour',
      lastDelivery: '2 days',
      memberSince: 'Jan 2020'
    },
    images: [
      'https://via.placeholder.com/600x400',
      'https://via.placeholder.com/600x400',
      'https://via.placeholder.com/600x400'
    ],
    description: `I am a professional graphic designer with over 5 years of experience in creating stunning logos and brand identities. I specialize in modern, minimalist designs that help businesses stand out from the competition.

What you'll get:
• Custom logo design
• High-resolution files (PNG, JPG, PDF)
• Vector files (AI, EPS)
• Multiple concepts to choose from
• Unlimited revisions
• Commercial usage rights
• 24/7 support

I work with businesses of all sizes, from startups to established companies. My goal is to create a logo that perfectly represents your brand and resonates with your target audience.`,
    packages: {
      basic: {
        name: 'Basic',
        price: 25,
        delivery: '2 days',
        revisions: '2',
        features: [
          '1 Logo concept',
          'High-resolution PNG & JPG',
          '2 Revisions',
          'Commercial use'
        ]
      },
      standard: {
        name: 'Standard',
        price: 50,
        delivery: '3 days',
        revisions: '5',
        features: [
          '3 Logo concepts',
          'High-resolution PNG & JPG',
          'Vector files (AI, EPS)',
          '5 Revisions',
          'Commercial use',
          'Social media kit'
        ]
      },
      premium: {
        name: 'Premium',
        price: 100,
        delivery: '5 days',
        revisions: 'Unlimited',
        features: [
          '5 Logo concepts',
          'All file formats',
          'Vector files (AI, EPS)',
          'Unlimited revisions',
          'Commercial use',
          'Social media kit',
          'Brand guidelines',
          '24/7 Priority support'
        ]
      }
    },
    reviews: [
      {
        id: 1,
        user: 'John Smith',
        avatar: 'https://via.placeholder.com/40x40',
        rating: 5,
        date: '1 week ago',
        comment: 'Amazing work! Sarah delivered exactly what I was looking for. The logo is perfect for my business and the communication was excellent throughout the process.'
      },
      {
        id: 2,
        user: 'Emily Johnson',
        avatar: 'https://via.placeholder.com/40x40',
        rating: 5,
        date: '2 weeks ago',
        comment: 'Professional, creative, and fast delivery. I highly recommend Sarah for any design work. Will definitely work with her again!'
      }
    ],
    faq: [
      {
        question: 'Do you provide source files?',
        answer: 'Yes, I provide all source files including AI, EPS, PNG, and JPG formats.'
      },
      {
        question: 'How many revisions do I get?',
        answer: 'It depends on the package you choose. Basic includes 2 revisions, Standard includes 5, and Premium includes unlimited revisions.'
      },
      {
        question: 'What if I need the logo faster?',
        answer: 'I offer express delivery for an additional fee. Please contact me before placing the order to discuss rush delivery options.'
      }
    ]
  };

  return (
    <div className="py-4">
      <Container>
        <Row>
          <Col lg={8}>
            {/* Service Images */}
            <Card className="mb-4">
              <Card.Body>
                <div className="mb-3">
                  <img 
                    src={service.images[0]} 
                    alt="Service" 
                    className="img-fluid rounded w-100"
                  />
                </div>
                <Row>
                  {service.images.slice(1).map((image, index) => (
                    <Col xs={6} key={index}>
                      <img 
                        src={image} 
                        alt={`Service ${index + 2}`} 
                        className="img-fluid rounded mb-2"
                      />
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>

            {/* Service Details */}
            <Card className="mb-4">
              <Card.Body>
                <h2 className="mb-3">{service.title}</h2>
                
                <div className="d-flex align-items-center mb-4">
                  <img 
                    src={service.seller.avatar} 
                    alt={service.seller.name}
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-1">{service.seller.name}</h6>
                    <div className="d-flex align-items-center">
                      <Badge bg="secondary" className="me-2">{service.seller.level}</Badge>
                      <div className="text-warning me-2">
                        {'★'.repeat(Math.floor(service.seller.rating))}
                      </div>
                      <span className="text-muted">
                        {service.seller.rating} ({service.seller.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                <Tabs defaultActiveKey="description" className="mb-3">
                  <Tab eventKey="description" title="Description">
                    <div className="py-3">
                      <p style={{ whiteSpace: 'pre-line' }}>{service.description}</p>
                    </div>
                  </Tab>
                  
                  <Tab eventKey="reviews" title={`Reviews (${service.reviews.length})`}>
                    <div className="py-3">
                      {service.reviews.map((review) => (
                        <div key={review.id} className="mb-4 pb-3 border-bottom">
                          <div className="d-flex align-items-center mb-2">
                            <img 
                              src={review.avatar} 
                              alt={review.user}
                              className="rounded-circle me-3"
                              width="40"
                              height="40"
                            />
                            <div>
                              <h6 className="mb-0">{review.user}</h6>
                              <div className="d-flex align-items-center">
                                <div className="text-warning me-2">
                                  {'★'.repeat(review.rating)}
                                </div>
                                <small className="text-muted">{review.date}</small>
                              </div>
                            </div>
                          </div>
                          <p className="mb-0">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </Tab>
                  
                  <Tab eventKey="faq" title="FAQ">
                    <div className="py-3">
                      {service.faq.map((item, index) => (
                        <div key={index} className="mb-3">
                          <h6>{item.question}</h6>
                          <p className="text-muted">{item.answer}</p>
                        </div>
                      ))}
                    </div>
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            {/* Pricing Packages */}
            <Card className="mb-4 sticky-top" style={{ top: '100px' }}>
              <Card.Header>
                <Tabs 
                  activeKey={selectedPackage} 
                  onSelect={(k) => setSelectedPackage(k)}
                  className="border-0"
                >
                  <Tab eventKey="basic" title="Basic" />
                  <Tab eventKey="standard" title="Standard" />
                  <Tab eventKey="premium" title="Premium" />
                </Tabs>
              </Card.Header>
              
              <Card.Body>
                <div className="text-center mb-3">
                  <h3 className="text-success mb-1">
                    ${service.packages[selectedPackage].price}
                  </h3>
                  <p className="text-muted mb-0">
                    {service.packages[selectedPackage].name} Package
                  </p>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span><i className="bi bi-clock me-2"></i>Delivery</span>
                    <strong>{service.packages[selectedPackage].delivery}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span><i className="bi bi-arrow-repeat me-2"></i>Revisions</span>
                    <strong>{service.packages[selectedPackage].revisions}</strong>
                  </div>
                </div>

                <div className="mb-3">
                  <h6>What's included:</h6>
                  <ul className="list-unstyled">
                    {service.packages[selectedPackage].features.map((feature, index) => (
                      <li key={index} className="mb-1">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="d-grid gap-2">
                  <Button variant="success" size="lg">
                    Continue (${service.packages[selectedPackage].price})
                  </Button>
                  <Button 
                    variant="outline-dark" 
                    onClick={() => setShowContactModal(true)}
                  >
                    Contact Seller
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Seller Info */}
            <Card>
              <Card.Body>
                <div className="text-center mb-3">
                  <img 
                    src={service.seller.avatar} 
                    alt={service.seller.name}
                    className="rounded-circle mb-2"
                    width="80"
                    height="80"
                  />
                  <h5>{service.seller.name}</h5>
                  <Badge bg="secondary">{service.seller.level}</Badge>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Response time</span>
                    <strong>{service.seller.responseTime}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Last delivery</span>
                    <strong>{service.seller.lastDelivery}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Member since</span>
                    <strong>{service.seller.memberSince}</strong>
                  </div>
                </div>

                <Button variant="outline-primary" className="w-100">
                  View Profile
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Contact Modal */}
      <Modal show={showContactModal} onHide={() => setShowContactModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Contact {service.seller.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control type="text" placeholder="Enter subject" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={4} 
                placeholder="Describe your project requirements..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowContactModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            Send Message
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ServiceDetail;
