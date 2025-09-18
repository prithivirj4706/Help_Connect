import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Tab, Tabs, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const Profile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('about');

  // Mock profile data
  const profile = {
    id: 1,
    name: 'Sarah Design',
    avatar: 'https://via.placeholder.com/150x150',
    title: 'Professional Graphic Designer',
    level: 'Level 2 Seller',
    rating: 4.9,
    reviews: 1247,
    orders: 2156,
    responseTime: '1 hour',
    memberSince: 'January 2020',
    location: 'New York, USA',
    languages: ['English (Native)', 'Spanish (Conversational)'],
    description: `I'm a passionate graphic designer with over 5 years of experience in creating stunning visual identities for businesses worldwide. I specialize in logo design, brand identity, and digital graphics that help businesses stand out from the competition.

My expertise includes:
• Logo Design & Brand Identity
• Business Card & Stationery Design
• Social Media Graphics
• Web Design Elements
• Print Design

I believe in creating designs that not only look beautiful but also communicate your brand's message effectively. Every project is unique, and I work closely with my clients to understand their vision and bring it to life.

When I'm not designing, I love exploring new design trends, traveling, and photography. I'm always excited to work on new projects and help businesses grow through great design!`,
    skills: [
      'Logo Design', 'Brand Identity', 'Adobe Illustrator', 'Adobe Photoshop',
      'Typography', 'Color Theory', 'Print Design', 'Web Design'
    ],
    services: [
      {
        id: 1,
        title: 'I will design a modern logo for your business',
        price: 25,
        image: 'https://via.placeholder.com/300x200',
        rating: 4.9,
        reviews: 456
      },
      {
        id: 2,
        title: 'I will create a complete brand identity package',
        price: 150,
        image: 'https://via.placeholder.com/300x200',
        rating: 5.0,
        reviews: 234
      },
      {
        id: 3,
        title: 'I will design business cards and stationery',
        price: 45,
        image: 'https://via.placeholder.com/300x200',
        rating: 4.8,
        reviews: 189
      }
    ],
    reviews: [
      {
        id: 1,
        user: 'John Smith',
        avatar: 'https://via.placeholder.com/40x40',
        rating: 5,
        date: '1 week ago',
        service: 'Logo Design',
        comment: 'Amazing work! Sarah delivered exactly what I was looking for. The logo is perfect for my business and the communication was excellent throughout the process.'
      },
      {
        id: 2,
        user: 'Emily Johnson',
        avatar: 'https://via.placeholder.com/40x40',
        rating: 5,
        date: '2 weeks ago',
        service: 'Brand Identity',
        comment: 'Professional, creative, and fast delivery. I highly recommend Sarah for any design work. Will definitely work with her again!'
      },
      {
        id: 3,
        user: 'Mike Davis',
        avatar: 'https://via.placeholder.com/40x40',
        rating: 4,
        date: '3 weeks ago',
        service: 'Business Cards',
        comment: 'Great design skills and attention to detail. The business cards look fantastic and really represent our brand well.'
      }
    ]
  };

  return (
    <div className="py-4">
      <Container>
        <Row>
          <Col lg={4}>
            {/* Profile Card */}
            <Card className="mb-4">
              <Card.Body className="text-center">
                <img 
                  src={profile.avatar} 
                  alt={profile.name}
                  className="rounded-circle mb-3"
                  width="120"
                  height="120"
                />
                <h4>{profile.name}</h4>
                <p className="text-muted mb-2">{profile.title}</p>
                <Badge bg="secondary" className="mb-3">{profile.level}</Badge>
                
                <div className="d-flex justify-content-center align-items-center mb-3">
                  <div className="text-warning me-2">
                    {'★'.repeat(Math.floor(profile.rating))}
                  </div>
                  <span>{profile.rating} ({profile.reviews} reviews)</span>
                </div>
                
                <Button variant="success" className="w-100 mb-2">
                  Contact Me
                </Button>
                <Button variant="outline-primary" className="w-100">
                  Follow
                </Button>
              </Card.Body>
            </Card>

            {/* Stats Card */}
            <Card className="mb-4">
              <Card.Body>
                <h6 className="mb-3">Stats</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span>Orders Completed</span>
                  <strong>{profile.orders.toLocaleString()}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Response Time</span>
                  <strong>{profile.responseTime}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Member Since</span>
                  <strong>{profile.memberSince}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Location</span>
                  <strong>{profile.location}</strong>
                </div>
              </Card.Body>
            </Card>

            {/* Languages Card */}
            <Card className="mb-4">
              <Card.Body>
                <h6 className="mb-3">Languages</h6>
                {profile.languages.map((language, index) => (
                  <Badge key={index} bg="light" text="dark" className="me-2 mb-2">
                    {language}
                  </Badge>
                ))}
              </Card.Body>
            </Card>

            {/* Skills Card */}
            <Card>
              <Card.Body>
                <h6 className="mb-3">Skills</h6>
                {profile.skills.map((skill, index) => (
                  <Badge key={index} bg="primary" className="me-2 mb-2">
                    {skill}
                  </Badge>
                ))}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={8}>
            <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
              <Tab eventKey="about" title="About">
                <Card>
                  <Card.Body>
                    <h5 className="mb-3">About Me</h5>
                    <p style={{ whiteSpace: 'pre-line' }}>{profile.description}</p>
                  </Card.Body>
                </Card>
              </Tab>

              <Tab eventKey="services" title={`Services (${profile.services.length})`}>
                <Row>
                  {profile.services.map((service) => (
                    <Col md={6} className="mb-4" key={service.id}>
                      <Card className="service-card h-100">
                        <Card.Img variant="top" src={service.image} />
                        <Card.Body>
                          <Card.Title className="h6">{service.title}</Card.Title>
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
              </Tab>

              <Tab eventKey="reviews" title={`Reviews (${profile.reviews.length})`}>
                <Card>
                  <Card.Body>
                    {profile.reviews.map((review) => (
                      <div key={review.id} className="mb-4 pb-3 border-bottom">
                        <div className="d-flex align-items-start">
                          <img 
                            src={review.avatar} 
                            alt={review.user}
                            className="rounded-circle me-3"
                            width="50"
                            height="50"
                          />
                          <div className="flex-grow-1">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                              <div>
                                <h6 className="mb-0">{review.user}</h6>
                                <small className="text-muted">{review.service} • {review.date}</small>
                              </div>
                              <div className="text-warning">
                                {'★'.repeat(review.rating)}
                              </div>
                            </div>
                            <p className="mb-0">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;
