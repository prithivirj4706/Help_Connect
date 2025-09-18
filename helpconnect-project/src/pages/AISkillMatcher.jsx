import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, ProgressBar, Alert } from 'react-bootstrap';

const AISkillMatcher = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectData, setProjectData] = useState({
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
    skills: [],
    experience: '',
    communication: ''
  });
  const [matches, setMatches] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const projectTypes = [
    'Logo Design', 'Website Development', 'Mobile App', 'Content Writing',
    'Digital Marketing', 'Video Editing', 'Data Analysis', 'Translation'
  ];

  const skillOptions = [
    'Adobe Photoshop', 'Adobe Illustrator', 'React', 'Node.js', 'Python',
    'SEO', 'Social Media', 'Video Production', 'Data Science', 'UI/UX Design'
  ];

  const mockMatches = [
    {
      id: 1,
      name: 'Sarah Design',
      avatar: 'https://via.placeholder.com/80x80',
      rating: 4.9,
      reviews: 1247,
      matchScore: 98,
      skills: ['Logo Design', 'Adobe Illustrator', 'Brand Identity'],
      price: '$25-50',
      responseTime: '1 hour',
      completedProjects: 500,
      aiInsight: 'Perfect match for your logo design needs with extensive experience in tech startups'
    },
    {
      id: 2,
      name: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/80x80',
      rating: 5.0,
      reviews: 892,
      matchScore: 95,
      skills: ['React', 'Node.js', 'Full Stack'],
      price: '$50-100',
      responseTime: '2 hours',
      completedProjects: 300,
      aiInsight: 'Excellent technical skills and proven track record with similar projects'
    },
    {
      id: 3,
      name: 'Creative Writer',
      avatar: 'https://via.placeholder.com/80x80',
      rating: 4.8,
      reviews: 634,
      matchScore: 87,
      skills: ['Content Writing', 'SEO', 'Copywriting'],
      price: '$15-35',
      responseTime: '30 minutes',
      completedProjects: 800,
      aiInsight: 'Strong writing skills with expertise in your industry sector'
    }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Simulate AI analysis
      setIsAnalyzing(true);
      setTimeout(() => {
        setMatches(mockMatches);
        setIsAnalyzing(false);
        setCurrentStep(5);
      }, 3000);
    }
  };

  const handleSkillToggle = (skill) => {
    setProjectData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <Card.Header>
              <h5 className="mb-0">Step 1: Project Type</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted mb-4">What type of project do you need help with?</p>
              <Row>
                {projectTypes.map((type, index) => (
                  <Col md={6} lg={4} className="mb-3" key={index}>
                    <Card 
                      className={`category-card cursor-pointer ${projectData.projectType === type ? 'border-primary bg-primary text-white' : ''}`}
                      onClick={() => setProjectData(prev => ({ ...prev, projectType: type }))}
                    >
                      <Card.Body className="text-center py-3">
                        <h6 className="mb-0">{type}</h6>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        );

      case 2:
        return (
          <Card>
            <Card.Header>
              <h5 className="mb-0">Step 2: Project Details</h5>
            </Card.Header>
            <Card.Body>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Budget Range</Form.Label>
                      <Form.Select 
                        value={projectData.budget}
                        onChange={(e) => setProjectData(prev => ({ ...prev, budget: e.target.value }))}
                      >
                        <option value="">Select budget</option>
                        <option value="under-50">Under $50</option>
                        <option value="50-100">$50 - $100</option>
                        <option value="100-500">$100 - $500</option>
                        <option value="500-1000">$500 - $1000</option>
                        <option value="over-1000">Over $1000</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Timeline</Form.Label>
                      <Form.Select 
                        value={projectData.timeline}
                        onChange={(e) => setProjectData(prev => ({ ...prev, timeline: e.target.value }))}
                      >
                        <option value="">Select timeline</option>
                        <option value="asap">ASAP (1-2 days)</option>
                        <option value="week">Within a week</option>
                        <option value="month">Within a month</option>
                        <option value="flexible">Flexible</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Project Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Describe your project in detail..."
                    value={projectData.description}
                    onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                  />
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
        );

      case 3:
        return (
          <Card>
            <Card.Header>
              <h5 className="mb-0">Step 3: Required Skills</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted mb-4">Select the skills that are important for your project:</p>
              <Row>
                {skillOptions.map((skill, index) => (
                  <Col md={6} lg={4} className="mb-2" key={index}>
                    <Badge
                      bg={projectData.skills.includes(skill) ? 'primary' : 'light'}
                      text={projectData.skills.includes(skill) ? 'white' : 'dark'}
                      className="p-2 w-100 cursor-pointer"
                      onClick={() => handleSkillToggle(skill)}
                    >
                      {skill}
                    </Badge>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        );

      case 4:
        return (
          <Card>
            <Card.Header>
              <h5 className="mb-0">Step 4: Preferences</h5>
            </Card.Header>
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Preferred Experience Level</Form.Label>
                  <Form.Select 
                    value={projectData.experience}
                    onChange={(e) => setProjectData(prev => ({ ...prev, experience: e.target.value }))}
                  >
                    <option value="">No preference</option>
                    <option value="beginner">Beginner (0-1 years)</option>
                    <option value="intermediate">Intermediate (2-5 years)</option>
                    <option value="expert">Expert (5+ years)</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Communication Style</Form.Label>
                  <Form.Select 
                    value={projectData.communication}
                    onChange={(e) => setProjectData(prev => ({ ...prev, communication: e.target.value }))}
                  >
                    <option value="">No preference</option>
                    <option value="frequent">Frequent updates</option>
                    <option value="milestone">Milestone-based</option>
                    <option value="minimal">Minimal communication</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
        );

      case 5:
        return (
          <div>
            <Alert variant="success" className="mb-4">
              <i className="bi bi-check-circle me-2"></i>
              AI Analysis Complete! Found {matches.length} perfect matches for your project.
            </Alert>
            
            {matches.map((match) => (
              <Card key={match.id} className="mb-4">
                <Card.Body>
                  <Row>
                    <Col md={2} className="text-center">
                      <img
                        src={match.avatar}
                        alt={match.name}
                        className="rounded-circle mb-2"
                        width="80"
                        height="80"
                      />
                      <div className="text-center">
                        <Badge bg="success" className="mb-1">
                          {match.matchScore}% Match
                        </Badge>
                      </div>
                    </Col>
                    <Col md={7}>
                      <h5>{match.name}</h5>
                      <div className="d-flex align-items-center mb-2">
                        <div className="text-warning me-2">
                          {'★'.repeat(Math.floor(match.rating))}
                        </div>
                        <span>{match.rating} ({match.reviews} reviews)</span>
                      </div>
                      <div className="mb-2">
                        {match.skills.map((skill, index) => (
                          <Badge key={index} bg="light" text="dark" className="me-1">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-muted mb-2">
                        <i className="bi bi-lightbulb me-1"></i>
                        <strong>AI Insight:</strong> {match.aiInsight}
                      </p>
                      <small className="text-muted">
                        Response time: {match.responseTime} • {match.completedProjects} projects completed
                      </small>
                    </Col>
                    <Col md={3} className="text-end">
                      <h5 className="text-success mb-2">{match.price}</h5>
                      <Button variant="primary" className="w-100 mb-2">
                        Contact Now
                      </Button>
                      <Button variant="outline-primary" className="w-100">
                        View Profile
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  if (isAnalyzing) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <Card>
              <Card.Body className="py-5">
                <div className="mb-4">
                  <i className="bi bi-robot fs-1 text-primary mb-3"></i>
                  <h4>AI is analyzing your requirements...</h4>
                  <p className="text-muted">Finding the perfect freelancers for your project</p>
                </div>
                <ProgressBar animated now={100} className="mb-3" />
                <div className="d-flex justify-content-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <div className="py-4">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            {/* Header */}
            <div className="text-center mb-4">
              <h2 className="mb-3">
                <i className="bi bi-robot text-primary me-2"></i>
                AI Skill Matcher
              </h2>
              <p className="text-muted">
                Let our AI find the perfect freelancer for your project in just a few steps
              </p>
            </div>

            {/* Progress */}
            {currentStep < 5 && (
              <Card className="mb-4">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span>Progress</span>
                    <span>{currentStep}/4</span>
                  </div>
                  <ProgressBar now={(currentStep / 4) * 100} />
                </Card.Body>
              </Card>
            )}

            {/* Step Content */}
            {renderStep()}

            {/* Navigation */}
            {currentStep < 5 && (
              <div className="d-flex justify-content-between mt-4">
                <Button 
                  variant="outline-secondary" 
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="primary" 
                  onClick={handleNext}
                  disabled={
                    (currentStep === 1 && !projectData.projectType) ||
                    (currentStep === 2 && (!projectData.budget || !projectData.timeline || !projectData.description))
                  }
                >
                  {currentStep === 4 ? 'Find Matches' : 'Next'}
                </Button>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AISkillMatcher;
