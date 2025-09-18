import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, Modal, Tab, Tabs, ListGroup } from 'react-bootstrap';

const CollaborativeWorkspace = () => {
  const [activeProject, setActiveProject] = useState(1);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showTaskModal, setShowTaskModal] = useState(false);

  const projects = [
    {
      id: 1,
      name: 'E-commerce Website Redesign',
      client: 'TechCorp Inc.',
      freelancer: 'DevMaster Pro',
      status: 'In Progress',
      progress: 65,
      deadline: '2024-02-15',
      members: [
        { id: 1, name: 'John Smith', role: 'Client', avatar: 'https://via.placeholder.com/32x32' },
        { id: 2, name: 'DevMaster Pro', role: 'Developer', avatar: 'https://via.placeholder.com/32x32' },
        { id: 3, name: 'Sarah Design', role: 'Designer', avatar: 'https://via.placeholder.com/32x32' }
      ]
    }
  ];

  const tasks = [
    {
      id: 1,
      title: 'Create wireframes for homepage',
      assignee: 'Sarah Design',
      status: 'completed',
      priority: 'high',
      dueDate: '2024-01-20',
      comments: 3
    },
    {
      id: 2,
      title: 'Develop user authentication system',
      assignee: 'DevMaster Pro',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-01-25',
      comments: 1
    },
    {
      id: 3,
      title: 'Design product catalog layout',
      assignee: 'Sarah Design',
      status: 'pending',
      priority: 'medium',
      dueDate: '2024-01-30',
      comments: 0
    }
  ];

  const files = [
    {
      id: 1,
      name: 'Homepage_Wireframes_v2.fig',
      type: 'figma',
      size: '2.4 MB',
      uploadedBy: 'Sarah Design',
      uploadedAt: '2 hours ago'
    },
    {
      id: 2,
      name: 'Database_Schema.sql',
      type: 'sql',
      size: '156 KB',
      uploadedBy: 'DevMaster Pro',
      uploadedAt: '1 day ago'
    },
    {
      id: 3,
      name: 'Brand_Guidelines.pdf',
      type: 'pdf',
      size: '5.2 MB',
      uploadedBy: 'John Smith',
      uploadedAt: '3 days ago'
    }
  ];

  const messages = [
    {
      id: 1,
      user: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/32x32',
      message: 'I\'ve completed the authentication system. Ready for testing!',
      time: '10 minutes ago'
    },
    {
      id: 2,
      user: 'Sarah Design',
      avatar: 'https://via.placeholder.com/32x32',
      message: 'Great! The wireframes are also ready. Should we schedule a review meeting?',
      time: '15 minutes ago'
    },
    {
      id: 3,
      user: 'John Smith',
      avatar: 'https://via.placeholder.com/32x32',
      message: 'Perfect timing! I can review both today at 3 PM. Does that work for everyone?',
      time: '20 minutes ago'
    }
  ];

  const currentProject = projects.find(p => p.id === activeProject);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'primary';
      case 'pending': return 'warning';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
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
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    <i className="bi bi-people me-2"></i>
                    Workspaces
                  </h5>
                  <Button variant="primary" size="sm">
                    <i className="bi bi-plus"></i>
                  </Button>
                </div>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {projects.map((project) => (
                    <ListGroup.Item
                      key={project.id}
                      action
                      active={activeProject === project.id}
                      onClick={() => setActiveProject(project.id)}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1">{project.name}</h6>
                          <small className="text-muted">{project.client}</small>
                        </div>
                        <Badge bg={project.status === 'In Progress' ? 'success' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Project Members */}
            <Card className="mt-3">
              <Card.Header>
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Team Members</h6>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => setShowInviteModal(true)}
                  >
                    <i className="bi bi-person-plus"></i>
                  </Button>
                </div>
              </Card.Header>
              <Card.Body>
                {currentProject?.members.map((member) => (
                  <div key={member.id} className="d-flex align-items-center mb-2">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="rounded-circle me-2"
                      width="32"
                      height="32"
                    />
                    <div>
                      <div className="fw-bold">{member.name}</div>
                      <small className="text-muted">{member.role}</small>
                    </div>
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
                      Client: {currentProject.client} • Deadline: {currentProject.deadline}
                    </p>
                  </div>
                  <div className="text-end">
                    <div className="mb-2">
                      <Badge bg="success">{currentProject.progress}% Complete</Badge>
                    </div>
                    <div className="progress" style={{ width: '150px' }}>
                      <div
                        className="progress-bar"
                        style={{ width: `${currentProject.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <Tabs defaultActiveKey="tasks" className="mb-4">
                  {/* Tasks Tab */}
                  <Tab eventKey="tasks" title="Tasks">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Project Tasks</h5>
                      <Button
                        variant="primary"
                        onClick={() => setShowTaskModal(true)}
                      >
                        <i className="bi bi-plus me-2"></i>
                        Add Task
                      </Button>
                    </div>

                    <Row>
                      {tasks.map((task) => (
                        <Col md={6} lg={4} className="mb-3" key={task.id}>
                          <Card>
                            <Card.Body>
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <Badge bg={getPriorityColor(task.priority)}>
                                  {task.priority}
                                </Badge>
                                <Badge bg={getStatusColor(task.status)}>
                                  {task.status}
                                </Badge>
                              </div>
                              <h6>{task.title}</h6>
                              <p className="text-muted small mb-2">
                                Assigned to: {task.assignee}
                              </p>
                              <p className="text-muted small mb-2">
                                Due: {task.dueDate}
                              </p>
                              <div className="d-flex justify-content-between align-items-center">
                                <small className="text-muted">
                                  <i className="bi bi-chat me-1"></i>
                                  {task.comments} comments
                                </small>
                                <Button variant="outline-primary" size="sm">
                                  View
                                </Button>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Tab>

                  {/* Files Tab */}
                  <Tab eventKey="files" title="Files">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Shared Files</h5>
                      <Button variant="primary">
                        <i className="bi bi-upload me-2"></i>
                        Upload File
                      </Button>
                    </div>

                    <Card>
                      <Card.Body>
                        {files.map((file) => (
                          <div key={file.id} className="d-flex align-items-center justify-content-between py-2 border-bottom">
                            <div className="d-flex align-items-center">
                              <i className={`bi bi-file-earmark-${file.type} fs-4 me-3 text-primary`}></i>
                              <div>
                                <h6 className="mb-0">{file.name}</h6>
                                <small className="text-muted">
                                  {file.size} • Uploaded by {file.uploadedBy} • {file.uploadedAt}
                                </small>
                              </div>
                            </div>
                            <div>
                              <Button variant="outline-primary" size="sm" className="me-2">
                                <i className="bi bi-download"></i>
                              </Button>
                              <Button variant="outline-secondary" size="sm">
                                <i className="bi bi-three-dots"></i>
                              </Button>
                            </div>
                          </div>
                        ))}
                      </Card.Body>
                    </Card>
                  </Tab>

                  {/* Chat Tab */}
                  <Tab eventKey="chat" title="Team Chat">
                    <Card style={{ height: '400px' }}>
                      <Card.Header>
                        <h6 className="mb-0">Team Discussion</h6>
                      </Card.Header>
                      <Card.Body className="overflow-auto">
                        {messages.map((message) => (
                          <div key={message.id} className="d-flex align-items-start mb-3">
                            <img
                              src={message.avatar}
                              alt={message.user}
                              className="rounded-circle me-2"
                              width="32"
                              height="32"
                            />
                            <div>
                              <div className="d-flex align-items-center mb-1">
                                <strong className="me-2">{message.user}</strong>
                                <small className="text-muted">{message.time}</small>
                              </div>
                              <p className="mb-0">{message.message}</p>
                            </div>
                          </div>
                        ))}
                      </Card.Body>
                      <Card.Footer>
                        <Form>
                          <div className="d-flex">
                            <Form.Control
                              type="text"
                              placeholder="Type a message..."
                              className="me-2"
                            />
                            <Button variant="primary">
                              <i className="bi bi-send"></i>
                            </Button>
                          </div>
                        </Form>
                      </Card.Footer>
                    </Card>
                  </Tab>

                  {/* Whiteboard Tab */}
                  <Tab eventKey="whiteboard" title="Whiteboard">
                    <Card>
                      <Card.Body className="text-center py-5">
                        <i className="bi bi-easel fs-1 text-muted mb-3"></i>
                        <h5>Interactive Whiteboard</h5>
                        <p className="text-muted mb-3">
                          Collaborate in real-time with drawings, notes, and diagrams
                        </p>
                        <Button variant="primary">
                          <i className="bi bi-pencil me-2"></i>
                          Start Drawing
                        </Button>
                      </Card.Body>
                    </Card>
                  </Tab>
                </Tabs>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      {/* Invite Modal */}
      <Modal show={showInviteModal} onHide={() => setShowInviteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Invite Team Member</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="Enter email address" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select>
                <option>Select role</option>
                <option value="client">Client</option>
                <option value="freelancer">Freelancer</option>
                <option value="collaborator">Collaborator</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Permissions</Form.Label>
              <Form.Check type="checkbox" label="Can view files" defaultChecked />
              <Form.Check type="checkbox" label="Can upload files" defaultChecked />
              <Form.Check type="checkbox" label="Can create tasks" />
              <Form.Check type="checkbox" label="Can manage project" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInviteModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            Send Invitation
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add Task Modal */}
      <Modal show={showTaskModal} onHide={() => setShowTaskModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Task Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter task title"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Task description..." />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Assign To</Form.Label>
                  <Form.Select>
                    <option>Select team member</option>
                    <option value="sarah">Sarah Design</option>
                    <option value="dev">DevMaster Pro</option>
                    <option value="john">John Smith</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Priority</Form.Label>
                  <Form.Select>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control type="date" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowTaskModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            Create Task
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CollaborativeWorkspace;
