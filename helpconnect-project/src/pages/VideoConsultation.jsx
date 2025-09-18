import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, Modal } from 'react-bootstrap';

const VideoConsultation = () => {
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultationType, setConsultationType] = useState('project-discussion');

  const freelancers = [
    {
      id: 1,
      name: 'Sarah Design',
      avatar: 'https://via.placeholder.com/80x80',
      title: 'Senior Graphic Designer',
      rating: 4.9,
      reviews: 1247,
      hourlyRate: 45,
      responseTime: '1 hour',
      languages: ['English', 'Spanish'],
      timezone: 'EST (UTC-5)',
      availability: 'Available now',
      specialties: ['Logo Design', 'Brand Identity', 'UI/UX'],
      consultationTypes: ['Project Discussion', 'Portfolio Review', 'Design Consultation']
    },
    {
      id: 2,
      name: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/80x80',
      title: 'Full Stack Developer',
      rating: 5.0,
      reviews: 892,
      hourlyRate: 75,
      responseTime: '2 hours',
      languages: ['English', 'French'],
      timezone: 'PST (UTC-8)',
      availability: 'Available tomorrow',
      specialties: ['React', 'Node.js', 'Database Design'],
      consultationTypes: ['Technical Review', 'Architecture Planning', 'Code Review']
    },
    {
      id: 3,
      name: 'Marketing Guru',
      avatar: 'https://via.placeholder.com/80x80',
      title: 'Digital Marketing Expert',
      rating: 4.8,
      reviews: 634,
      hourlyRate: 60,
      responseTime: '30 minutes',
      languages: ['English', 'German'],
      timezone: 'CET (UTC+1)',
      availability: 'Available in 3 hours',
      specialties: ['SEO', 'Social Media', 'PPC Campaigns'],
      consultationTypes: ['Strategy Session', 'Campaign Review', 'Market Analysis']
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
  ];

  const consultationTypes = [
    { value: 'project-discussion', label: 'Project Discussion', duration: '30 min', price: 25 },
    { value: 'portfolio-review', label: 'Portfolio Review', duration: '45 min', price: 35 },
    { value: 'technical-consultation', label: 'Technical Consultation', duration: '60 min', price: 50 },
    { value: 'strategy-session', label: 'Strategy Session', duration: '90 min', price: 75 }
  ];

  const handleBookConsultation = (freelancer) => {
    setSelectedFreelancer(freelancer);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = () => {
    // In a real app, this would create the booking
    console.log('Booking consultation:', {
      freelancer: selectedFreelancer,
      date: selectedDate,
      time: selectedTime,
      type: consultationType
    });
    setShowBookingModal(false);
    // Show success message
  };

  const selectedConsultationType = consultationTypes.find(type => type.value === consultationType);

  return (
    <div className="py-4">
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="mb-3">
            <i className="bi bi-camera-video text-primary me-2"></i>
            Video Consultations
          </h2>
          <p className="text-muted">
            Schedule face-to-face meetings with freelancers before hiring them
          </p>
        </div>

        {/* Benefits Section */}
        <Row className="mb-5">
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-person-check fs-1 text-success mb-3"></i>
                <h5>Meet Before You Hire</h5>
                <p className="text-muted">Get to know freelancers personally and assess their communication skills</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-chat-square-dots fs-1 text-primary mb-3"></i>
                <h5>Discuss Project Details</h5>
                <p className="text-muted">Clarify requirements, timeline, and expectations in real-time</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-shield-check fs-1 text-warning mb-3"></i>
                <h5>Reduce Project Risk</h5>
                <p className="text-muted">Make informed decisions and avoid miscommunication</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Available Freelancers */}
        <h4 className="mb-4">Available for Video Consultations</h4>
        <Row>
          {freelancers.map((freelancer) => (
            <Col lg={4} md={6} className="mb-4" key={freelancer.id}>
              <Card className="h-100">
                <Card.Body>
                  <div className="text-center mb-3">
                    <img
                      src={freelancer.avatar}
                      alt={freelancer.name}
                      className="rounded-circle mb-2"
                      width="80"
                      height="80"
                    />
                    <h5>{freelancer.name}</h5>
                    <p className="text-muted mb-2">{freelancer.title}</p>
                    <Badge bg="success" className="mb-2">{freelancer.availability}</Badge>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Rating:</span>
                      <div>
                        <span className="text-warning me-1">★</span>
                        {freelancer.rating} ({freelancer.reviews})
                      </div>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Hourly Rate:</span>
                      <strong>${freelancer.hourlyRate}/hr</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Response Time:</span>
                      <span>{freelancer.responseTime}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Timezone:</span>
                      <span>{freelancer.timezone}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h6>Specialties:</h6>
                    {freelancer.specialties.map((specialty, index) => (
                      <Badge key={index} bg="light" text="dark" className="me-1 mb-1">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="mb-3">
                    <h6>Languages:</h6>
                    {freelancer.languages.map((language, index) => (
                      <Badge key={index} bg="secondary" className="me-1">
                        {language}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    variant="primary"
                    className="w-100"
                    onClick={() => handleBookConsultation(freelancer)}
                  >
                    Book Consultation
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* How It Works */}
        <Card className="mt-5">
          <Card.Header>
            <h5 className="mb-0">How Video Consultations Work</h5>
          </Card.Header>
          <Card.Body>
            <Row>
              <Col md={3} className="text-center mb-3">
                <div className="mb-2">
                  <i className="bi bi-calendar-check fs-2 text-primary"></i>
                </div>
                <h6>1. Schedule</h6>
                <p className="text-muted small">Choose a freelancer and book a time slot</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="mb-2">
                  <i className="bi bi-credit-card fs-2 text-success"></i>
                </div>
                <h6>2. Pay</h6>
                <p className="text-muted small">Secure payment for consultation time</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="mb-2">
                  <i className="bi bi-camera-video fs-2 text-warning"></i>
                </div>
                <h6>3. Meet</h6>
                <p className="text-muted small">Join the video call at scheduled time</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="mb-2">
                  <i className="bi bi-handshake fs-2 text-info"></i>
                </div>
                <h6>4. Decide</h6>
                <p className="text-muted small">Hire the freelancer or continue searching</p>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Book Video Consultation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedFreelancer && (
            <div>
              <div className="d-flex align-items-center mb-4">
                <img
                  src={selectedFreelancer.avatar}
                  alt={selectedFreelancer.name}
                  className="rounded-circle me-3"
                  width="60"
                  height="60"
                />
                <div>
                  <h5>{selectedFreelancer.name}</h5>
                  <p className="text-muted mb-0">{selectedFreelancer.title}</p>
                </div>
              </div>

              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Consultation Type</Form.Label>
                      <Form.Select
                        value={consultationType}
                        onChange={(e) => setConsultationType(e.target.value)}
                      >
                        {consultationTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label} ({type.duration}) - ${type.price}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Available Time Slots</Form.Label>
                  <Row>
                    {timeSlots.map((time, index) => (
                      <Col xs={6} md={3} className="mb-2" key={index}>
                        <Button
                          variant={selectedTime === time ? 'primary' : 'outline-primary'}
                          size="sm"
                          className="w-100"
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      </Col>
                    ))}
                  </Row>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Additional Notes (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Describe what you'd like to discuss during the consultation..."
                  />
                </Form.Group>

                {selectedConsultationType && (
                  <Card className="bg-light">
                    <Card.Body>
                      <h6>Consultation Summary</h6>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Type:</span>
                        <span>{selectedConsultationType.label}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Duration:</span>
                        <span>{selectedConsultationType.duration}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Date & Time:</span>
                        <span>{selectedDate} at {selectedTime}</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between">
                        <strong>Total:</strong>
                        <strong>${selectedConsultationType.price}</strong>
                      </div>
                    </Card.Body>
                  </Card>
                )}
              </Form>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirmBooking}
            disabled={!selectedDate || !selectedTime}
          >
            Confirm Booking
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default VideoConsultation;
