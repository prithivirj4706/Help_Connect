import React, { useState } from 'react';
import { Navbar, Nav, Container, Form, Button, Dropdown, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <Navbar expand="lg" className="navbar-custom" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          <i className="bi bi-lightning-charge text-success me-2"></i>
          HelpConnect
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/services">Browse Services</Nav.Link>
            <Dropdown as={Nav.Item}>
              <Dropdown.Toggle as={Nav.Link} id="categories-dropdown">
                Categories
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/services?category=graphics-design">Graphics & Design</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=digital-marketing">Digital Marketing</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=writing-translation">Writing & Translation</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=video-animation">Video & Animation</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=music-audio">Music & Audio</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=programming-tech">Programming & Tech</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=business">Business</Dropdown.Item>
                <Dropdown.Item as={Link} to="/services?category=lifestyle">Lifestyle</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            
            {/* New Features Menu */}
            <Dropdown as={Nav.Item}>
              <Dropdown.Toggle as={Nav.Link} id="features-dropdown">
                <i className="bi bi-star-fill text-warning me-1"></i>
                New Features
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/ai-matcher">
                  <i className="bi bi-robot me-2"></i>AI Skill Matcher
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/video-consultation">
                  <i className="bi bi-camera-video me-2"></i>Video Consultations
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/workspace">
                  <i className="bi bi-people me-2"></i>Collaborative Workspace
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/assessment">
                  <i className="bi bi-clipboard-check me-2"></i>Skill Assessment
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/progress">
                  <i className="bi bi-graph-up me-2"></i>Progress Tracking
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
          
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search for services..."
              className="me-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '300px' }}
            />
            <Button variant="outline-success" type="submit">
              <i className="bi bi-search"></i>
            </Button>
          </Form>
          
          <Nav>
            <Nav.Link as={Link} to="/messages" className="position-relative">
              <i className="bi bi-chat-dots fs-5"></i>
              <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle rounded-pill">
                3
              </Badge>
            </Nav.Link>
            
            <Dropdown as={Nav.Item}>
              <Dropdown.Toggle as={Nav.Link} id="user-dropdown">
                <img 
                  src="https://via.placeholder.com/32x32" 
                  alt="Profile" 
                  className="rounded-circle me-1"
                  width="32"
                  height="32"
                />
                John Doe
              </Dropdown.Toggle>
              <Dropdown.Menu align="end">
                <Dropdown.Item as={Link} to="/profile/1">
                  <i className="bi bi-person me-2"></i>My Profile
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/orders">
                  <i className="bi bi-bag me-2"></i>My Orders
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/earnings">
                  <i className="bi bi-currency-dollar me-2"></i>Earnings
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/settings">
                  <i className="bi bi-gear me-2"></i>Settings
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item>
                  <i className="bi bi-box-arrow-right me-2"></i>Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            
            <Button variant="success" className="ms-2 btn-primary-custom">
              Become a Seller
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
