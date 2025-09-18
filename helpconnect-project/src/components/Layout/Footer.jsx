import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row>
          <Col md={3}>
            <h5 className="mb-3">
              <i className="bi bi-lightning-charge text-success me-2"></i>
              HelpConnect
            </h5>
            <p className="text-light">
              The world's largest marketplace for creative and professional services.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-linkedin"></i></a>
            </div>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li><Link to="/services?category=graphics-design" className="text-light text-decoration-none">Graphics & Design</Link></li>
              <li><Link to="/services?category=digital-marketing" className="text-light text-decoration-none">Digital Marketing</Link></li>
              <li><Link to="/services?category=writing-translation" className="text-light text-decoration-none">Writing & Translation</Link></li>
              <li><Link to="/services?category=video-animation" className="text-light text-decoration-none">Video & Animation</Link></li>
              <li><Link to="/services?category=programming-tech" className="text-light text-decoration-none">Programming & Tech</Link></li>
            </ul>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">About</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-light text-decoration-none">Press & News</a></li>
              <li><a href="#" className="text-light text-decoration-none">Partnerships</a></li>
              <li><a href="#" className="text-light text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" className="text-light text-decoration-none">Terms of Service</a></li>
            </ul>
          </Col>
          
          <Col md={2}>
            <h6 className="mb-3">Support</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Help & Support</a></li>
              <li><a href="#" className="text-light text-decoration-none">Trust & Safety</a></li>
              <li><a href="#" className="text-light text-decoration-none">Selling on HelpConnect</a></li>
              <li><a href="#" className="text-light text-decoration-none">Buying on HelpConnect</a></li>
            </ul>
          </Col>
          
          <Col md={3}>
            <h6 className="mb-3">New Features</h6>
            <ul className="list-unstyled">
              <li><Link to="/ai-matcher" className="text-light text-decoration-none">
                <i className="bi bi-robot me-2"></i>AI Skill Matcher
              </Link></li>
              <li><Link to="/video-consultation" className="text-light text-decoration-none">
                <i className="bi bi-camera-video me-2"></i>Video Consultations
              </Link></li>
              <li><Link to="/workspace" className="text-light text-decoration-none">
                <i className="bi bi-people me-2"></i>Collaborative Workspace
              </Link></li>
              <li><Link to="/assessment" className="text-light text-decoration-none">
                <i className="bi bi-clipboard-check me-2"></i>Skill Assessment
              </Link></li>
              <li><Link to="/progress" className="text-light text-decoration-none">
                <i className="bi bi-graph-up me-2"></i>Progress Tracking
              </Link></li>
            </ul>
          </Col>
        </Row>
        
        <hr className="my-4" />
        
        <Row>
          <Col md={6}>
            <p className="mb-0 text-light">&copy; 2024 HelpConnect. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0 text-light">
              <i className="bi bi-globe me-2"></i>English
              <i className="bi bi-currency-dollar ms-3 me-2"></i>USD
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
