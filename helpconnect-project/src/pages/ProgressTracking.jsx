import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar, Form, Modal, Tab, Tabs } from 'react-bootstrap';

const ProgressTracking = () => {
  const [selectedProject, setSelectedProject] = useState(1);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const projects = [
    {
      id: 1,
      name: 'E-commerce Website Development',
      client: 'TechCorp Inc.',
      freelancer: 'DevMaster Pro',
      startDate: '2024-01-01',
      endDate: '2024-02-15',
      budget: 2500,
      spent: 1625,
      overallProgress: 65,
      status: 'In Progress',
      lastUpdate: '2 hours ago'
    },
    {
      id: 2,
      name: 'Brand Identity Design',
      client: 'StartupXYZ',
      freelancer: 'Sarah Design',
      startDate: '2024-01-10',
      endDate: '2024-01-31',
      budget: 800,
      spent: 600,
      overallProgress: 80,
      status: 'In Progress',
      lastUpdate: '1 day ago'
    }
  ];

  const milestones = [
    {
      id: 1,
      projectId: 1,
      title: 'Project Setup & Planning',
      description: 'Initial project setup, requirements gathering, and technical planning',
      progress: 100,
      status: 'completed',
      dueDate: '2024-01-05',
      completedDate: '2024-01-04',
      budget: 300,
      spent: 280
    },
    {
      id: 2,
      projectId: 1,
      title: 'Database Design & Backend API',
      description: 'Design database schema and develop REST API endpoints',
      progress: 85,
      status: 'in-progress',
      dueDate: '2024-01-20',
      completedDate: null,
      budget: 800,
      spent: 680
    },
    {
      id: 3,
      projectId: 1,
      title: 'Frontend Development',
      description: 'Develop user interface and integrate with backend APIs',
      progress: 45,
      status: 'in-progress',
      dueDate: '2024-02-05',
      completedDate: null,
      budget: 900,
      spent: 405
    },
    {
      id: 4,
      projectId: 1,
      title: 'Testing & Deployment',
      description: 'Comprehensive testing and production deployment',
      progress: 0,
      status: 'pending',
      dueDate: '2024-02-15',
      completedDate: null,
      budget: 500,
      spent: 0
    }
  ];

  const updates = [
    {
      id: 1,
      projectId: 1,
      author: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/40x40',
      type: 'progress',
      title: 'Backend API Development Update',
      message: 'Completed user authentication and product management endpoints. Working on payment integration next.',
      timestamp: '2 hours ago',
      attachments: ['api-documentation.pdf'],
      milestoneId: 2
    },
    {
      id: 2,
      projectId: 1,
      author: 'John Smith',
      avatar: 'https://via.placeholder.com/40x40',
      type: 'feedback',
      title: 'Client Feedback on UI Mockups',
      message: 'The mockups look great! Please make the checkout button more prominent and adjust the color scheme slightly.',
      timestamp: '1 day ago',
      attachments: ['feedback-notes.docx'],
      milestoneId: 3
    },
    {
      id: 3,
      projectId: 1,
      author: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/40x40',
      type: 'milestone',
      title: 'Milestone Completed: Project Setup',
      message: 'Successfully completed the project setup phase. All requirements documented and technical architecture finalized.',
      timestamp: '3 days ago',
      attachments: [],
      milestoneId: 1
    }
  ];

  const timeEntries = [
    {
      id: 1,
      projectId: 1,
      freelancer: 'DevMaster Pro',
      date: '2024-01-22',
      hours: 6,
      description: 'Developed payment gateway integration',
      hourlyRate: 75,
      milestoneId: 2
    },
    {
      id: 2,
      projectId: 1,
      freelancer: 'DevMaster Pro',
      date: '2024-01-21',
      hours: 8,
      description: 'Created user authentication system',
      hourlyRate: 75,
      milestoneId: 2
    },
    {
      id: 3,
      projectId: 1,
      freelancer: 'DevMaster Pro',
      date: '2024-01-20',
      hours: 4,
      description: 'Database schema optimization',
      hourlyRate: 75,
      milestoneId: 2
    }
  ];

  const currentProject = projects.find(p => p.id === selectedProject);
  const projectMilestones = milestones.filter(m => m.projectId === selectedProject);
  const projectUpdates = updates.filter(u => u.projectId === selectedProject);
  const projectTimeEntries = timeEntries.filter(t => t.projectId === selectedProject);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'primary';
      case 'pending': return 'warning';
      case 'overdue': return 'danger';
      default: return 'secondary';
    }
  };

  const getUpdateTypeIcon = (type) => {
    switch (type) {
      case 'progress': return 'bi-graph-up';
      case 'feedback': return 'bi-chat-square-text';
      case 'milestone': return 'bi-flag';
      case 'issue': return 'bi-exclamation-triangle';
      default: return 'bi-info-circle';
    }
  };

  return (
    <div className="py-4">
      <Container fluid>
        <Row>
          {/* Sidebar */}
          <Col lg={3} className="border-end">
            <Card>
              <Card.Header>
                <h5 className="mb-0">
                  <i className="bi bi-graph-up me-2"></i>
                  Active Projects
                </h5>
              </Card.Header>
              <Card.Body className="p-0">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className={`p-3 border-bottom cursor-pointer ${selectedProject === project.id ? 'bg-light' : ''}`}
                    onClick={() => setSelectedProject(project.id)}
                  >
                    <h6 className="mb-1">{project.name}</h6>
                    <p className="text-muted small mb-2">{project.client}</p>
                    <div className="mb-2">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <small>Progress</small>
                        <small>{project.overallProgress}%</small>
                      </div>
                      <ProgressBar 
                        now={project.overallProgress} 
                        size="sm"
                        variant={project.overallProgress >= 70 ? 'success' : 'primary'}
                      />
                    </div>
                    <Badge bg={getStatusColor(project.status.toLowerCase().replace(' ', '-'))}>
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>

          {/* Main Content */}
          <Col lg={9}>
            {currentProject && (
              <div>
                {/* Project Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h3>{currentProject.name}</h3>
                    <p className="text-muted mb-0">
                      {currentProject.client} • {currentProject.freelancer}
                    </p>
                  </div>
                  <div className="text-end">
                    <Badge bg="success" className="fs-6 mb-2">
                      {currentProject.overallProgress}% Complete
                    </Badge>
                    <p className="text-muted small mb-0">
                      Last update: {currentProject.lastUpdate}
                    </p>
                  </div>
                </div>

                {/* Project Stats */}
                <Row className="mb-4">
                  <Col md={3}>
                    <Card className="text-center">
                      <Card.Body>
                        <h4 className="text-primary">{currentProject.overallProgress}%</h4>
                        <p className="text-muted mb-0">Overall Progress</p>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="text-center">
                      <Card.Body>
                        <h4 className="text-success">${currentProject.spent}</h4>
                        <p className="text-muted mb-0">Spent of ${currentProject.budget}</p>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="text-center">
                      <Card.Body>
                        <h4 className="text-warning">{projectMilestones.filter(m => m.status === 'completed').length}</h4>
                        <p className="text-muted mb-0">Milestones Complete</p>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="text-center">
                      <Card.Body>
                        <h4 className="text-info">{projectTimeEntries.reduce((sum, entry) => sum + entry.hours, 0)}</h4>
                        <p className="text-muted mb-0">Hours Logged</p>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Tabs defaultActiveKey="milestones" className="mb-4">
                  {/* Milestones Tab */}
                  <Tab eventKey="milestones" title="Milestones">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Project Milestones</h5>
                      <Button
                        variant="primary"
                        onClick={() => setShowMilestoneModal(true)}
                      >
                        <i className="bi bi-plus me-2"></i>
                        Add Milestone
                      </Button>
                    </div>

                    {projectMilestones.map((milestone, index) => (
                      <Card key={milestone.id} className="mb-3">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center mb-2">
                                <h6 className="mb-0 me-2">{milestone.title}</h6>
                                <Badge bg={getStatusColor(milestone.status)}>
                                  {milestone.status.replace('-', ' ')}
                                </Badge>
                              </div>
                              <p className="text-muted mb-2">{milestone.description}</p>
                              <small className="text-muted">
                                Due: {milestone.dueDate} 
                                {milestone.completedDate && ` • Completed: ${milestone.completedDate}`}
                              </small>
                            </div>
                            <div className="text-end" style={{ minWidth: '150px' }}>
                              <div className="mb-2">
                                <strong>{milestone.progress}%</strong>
                              </div>
                              <ProgressBar 
                                now={milestone.progress} 
                                size="sm"
                                variant={milestone.status === 'completed' ? 'success' : 'primary'}
                              />
                              <small className="text-muted">
                                ${milestone.spent} / ${milestone.budget}
                              </small>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))}
                  </Tab>

                  {/* Updates Tab */}
                  <Tab eventKey="updates" title="Updates">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Project Updates</h5>
                      <Button
                        variant="primary"
                        onClick={() => setShowUpdateModal(true)}
                      >
                        <i className="bi bi-plus me-2"></i>
                        Post Update
                      </Button>
                    </div>

                    {projectUpdates.map((update) => (
                      <Card key={update.id} className="mb-3">
                        <Card.Body>
                          <div className="d-flex align-items-start">
                            <img
                              src={update.avatar}
                              alt={update.author}
                              className="rounded-circle me-3"
                              width="40"
                              height="40"
                            />
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center mb-2">
                                <i className={`${getUpdateTypeIcon(update.type)} me-2 text-primary`}></i>
                                <h6 className="mb-0 me-2">{update.title}</h6>
                                <small className="text-muted">{update.timestamp}</small>
                              </div>
                              <p className="mb-2">{update.message}</p>
                              {update.attachments.length > 0 && (
                                <div>
                                  {update.attachments.map((attachment, index) => (
                                    <Badge key={index} bg="light" text="dark" className="me-2">
                                      <i className="bi bi-paperclip me-1"></i>
                                      {attachment}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))}
                  </Tab>

                  {/* Time Tracking Tab */}
                  <Tab eventKey="time" title="Time Tracking">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Time Entries</h5>
                      <div>
                        <strong>Total: {projectTimeEntries.reduce((sum, entry) => sum + entry.hours, 0)} hours</strong>
                      </div>
                    </div>

                    <Card>
                      <Card.Body>
                        {projectTimeEntries.map((entry) => (
                          <div key={entry.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                            <div>
                              <h6 className="mb-1">{entry.description}</h6>
                              <small className="text-muted">
                                {entry.date} • {entry.freelancer}
                              </small>
                            </div>
                            <div className="text-end">
                              <div><strong>{entry.hours} hours</strong></div>
                              <small className="text-muted">
                                ${entry.hourlyRate}/hr = ${entry.hours * entry.hourlyRate}
                              </small>
                            </div>
                          </div>
                        ))}
                      </Card.Body>
                    </Card>
                  </Tab>

                  {/* Analytics Tab */}
                  <Tab eventKey="analytics" title="Analytics">
                    <Row>
                      <Col md={6}>
                        <Card className="mb-4">
                          <Card.Header>
                            <h6 className="mb-0">Budget vs Spent</h6>
                          </Card.Header>
                          <Card.Body>
                            <div className="mb-3">
                              <div className="d-flex justify-content-between mb-1">
                                <span>Budget Used</span>
                                <span>{Math.round((currentProject.spent / currentProject.budget) * 100)}%</span>
                              </div>
                              <ProgressBar 
                                now={(currentProject.spent / currentProject.budget) * 100}
                                variant={currentProject.spent > currentProject.budget * 0.8 ? 'warning' : 'success'}
                              />
                            </div>
                            <div className="d-flex justify-content-between">
                              <span>Remaining: ${currentProject.budget - currentProject.spent}</span>
                              <span>Total: ${currentProject.budget}</span>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={6}>
                        <Card className="mb-4">
                          <Card.Header>
                            <h6 className="mb-0">Timeline Progress</h6>
                          </Card.Header>
                          <Card.Body>
                            <div className="mb-3">
                              <div className="d-flex justify-content-between mb-1">
                                <span>Time Elapsed</span>
                                <span>65%</span>
                              </div>
                              <ProgressBar now={65} variant="info" />
                            </div>
                            <div className="d-flex justify-content-between">
                              <span>Start: {currentProject.startDate}</span>
                              <span>End: {currentProject.endDate}</span>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  </Tab>
                </Tabs>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      {/* Add Milestone Modal */}
      <Modal show={showMilestoneModal} onHide={() => setShowMilestoneModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Milestone</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Milestone Title</Form.Label>
              <Form.Control type="text" placeholder="Enter milestone title" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Describe the milestone..." />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Due Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Budget</Form.Label>
                  <Form.Control type="number" placeholder="0" />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowMilestoneModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            Create Milestone
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Post Update Modal */}
      <Modal show={showUpdateModal} onHide={() => setShowUpdateModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Post Project Update</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Update Type</Form.Label>
              <Form.Select>
                <option value="progress">Progress Update</option>
                <option value="feedback">Client Feedback</option>
                <option value="milestone">Milestone Update</option>
                <option value="issue">Issue/Blocker</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" placeholder="Update title" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Describe the update..." />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Related Milestone</Form.Label>
              <Form.Select>
                <option value="">Select milestone (optional)</option>
                {projectMilestones.map((milestone) => (
                  <option key={milestone.id} value={milestone.id}>
                    {milestone.title}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUpdateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            Post Update
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ProgressTracking;
