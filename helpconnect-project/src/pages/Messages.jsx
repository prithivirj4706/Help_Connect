import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, ListGroup } from 'react-bootstrap';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  // Mock conversations data
  const conversations = [
    {
      id: 1,
      user: 'John Smith',
      avatar: 'https://via.placeholder.com/40x40',
      lastMessage: 'Thanks for the amazing logo design!',
      time: '2 min ago',
      unread: 2,
      online: true
    },
    {
      id: 2,
      user: 'Emily Johnson',
      avatar: 'https://via.placeholder.com/40x40',
      lastMessage: 'When can you start the project?',
      time: '1 hour ago',
      unread: 0,
      online: false
    },
    {
      id: 3,
      user: 'Mike Davis',
      avatar: 'https://via.placeholder.com/40x40',
      lastMessage: 'I need some revisions on the design',
      time: '3 hours ago',
      unread: 1,
      online: true
    },
    {
      id: 4,
      user: 'Lisa Wilson',
      avatar: 'https://via.placeholder.com/40x40',
      lastMessage: 'Perfect! Exactly what I wanted',
      time: '1 day ago',
      unread: 0,
      online: false
    }
  ];

  // Mock messages for selected chat
  const messages = {
    1: [
      {
        id: 1,
        sender: 'John Smith',
        message: 'Hi Sarah! I saw your logo design portfolio and I\'m interested in hiring you for my startup.',
        time: '10:30 AM',
        isOwn: false
      },
      {
        id: 2,
        sender: 'You',
        message: 'Hello John! Thank you for reaching out. I\'d be happy to help with your logo design. Could you tell me more about your startup and what kind of logo you\'re looking for?',
        time: '10:35 AM',
        isOwn: true
      },
      {
        id: 3,
        sender: 'John Smith',
        message: 'It\'s a tech startup focused on AI solutions. I\'m looking for something modern and professional, maybe incorporating some tech elements.',
        time: '10:40 AM',
        isOwn: false
      },
      {
        id: 4,
        sender: 'You',
        message: 'That sounds exciting! I have experience with tech logos. What\'s your budget and timeline for this project?',
        time: '10:42 AM',
        isOwn: true
      },
      {
        id: 5,
        sender: 'John Smith',
        message: 'I have a budget of around $100 and I need it within a week. Is that feasible?',
        time: '10:45 AM',
        isOwn: false
      },
      {
        id: 6,
        sender: 'You',
        message: 'Absolutely! That fits perfectly with my Premium package. I can deliver 5 logo concepts within 5 days with unlimited revisions. Would you like to proceed?',
        time: '10:47 AM',
        isOwn: true
      },
      {
        id: 7,
        sender: 'John Smith',
        message: 'Thanks for the amazing logo design!',
        time: '11:30 AM',
        isOwn: false
      }
    ]
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the server
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);
  const chatMessages = messages[selectedChat] || [];

  return (
    <div className="py-4">
      <Container fluid>
        <Row className="h-100">
          {/* Conversations List */}
          <Col lg={4} className="border-end">
            <Card className="h-100">
              <Card.Header>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Messages</h5>
                  <Button variant="primary" size="sm">
                    <i className="bi bi-plus"></i> New
                  </Button>
                </div>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {conversations.map((conversation) => (
                    <ListGroup.Item
                      key={conversation.id}
                      action
                      active={selectedChat === conversation.id}
                      onClick={() => setSelectedChat(conversation.id)}
                      className="border-0"
                    >
                      <div className="d-flex align-items-center">
                        <div className="position-relative me-3">
                          <img
                            src={conversation.avatar}
                            alt={conversation.user}
                            className="rounded-circle"
                            width="50"
                            height="50"
                          />
                          {conversation.online && (
                            <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white" style={{width: '12px', height: '12px'}}></span>
                          )}
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <h6 className="mb-1">{conversation.user}</h6>
                            <small className="text-muted">{conversation.time}</small>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <p className="mb-0 text-muted small text-truncate" style={{maxWidth: '200px'}}>
                              {conversation.lastMessage}
                            </p>
                            {conversation.unread > 0 && (
                              <Badge bg="primary" pill>{conversation.unread}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          {/* Chat Area */}
          <Col lg={8}>
            {selectedConversation ? (
              <Card className="h-100">
                {/* Chat Header */}
                <Card.Header>
                  <div className="d-flex align-items-center">
                    <img
                      src={selectedConversation.avatar}
                      alt={selectedConversation.user}
                      className="rounded-circle me-3"
                      width="40"
                      height="40"
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-0">{selectedConversation.user}</h6>
                      <small className="text-muted">
                        {selectedConversation.online ? 'Online' : 'Last seen 2 hours ago'}
                      </small>
                    </div>
                    <div>
                      <Button variant="outline-primary" size="sm" className="me-2">
                        <i className="bi bi-camera-video"></i>
                      </Button>
                      <Button variant="outline-primary" size="sm">
                        <i className="bi bi-three-dots"></i>
                      </Button>
                    </div>
                  </div>
                </Card.Header>

                {/* Messages */}
                <Card.Body className="flex-grow-1 overflow-auto" style={{height: '400px'}}>
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`d-flex mb-3 ${message.isOwn ? 'justify-content-end' : 'justify-content-start'}`}
                    >
                      <div className={`max-w-75 ${message.isOwn ? 'order-2' : 'order-1'}`}>
                        <div
                          className={`p-3 rounded-3 ${
                            message.isOwn 
                              ? 'bg-primary text-white' 
                              : 'bg-light text-dark'
                          }`}
                        >
                          <p className="mb-0">{message.message}</p>
                        </div>
                        <small className={`text-muted d-block mt-1 ${message.isOwn ? 'text-end' : 'text-start'}`}>
                          {message.time}
                        </small>
                      </div>
                      {!message.isOwn && (
                        <img
                          src={selectedConversation.avatar}
                          alt={selectedConversation.user}
                          className="rounded-circle me-2 order-0"
                          width="32"
                          height="32"
                        />
                      )}
                    </div>
                  ))}
                </Card.Body>

                {/* Message Input */}
                <Card.Footer>
                  <Form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}>
                    <div className="d-flex align-items-center">
                      <Button variant="outline-secondary" className="me-2">
                        <i className="bi bi-paperclip"></i>
                      </Button>
                      <Form.Control
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="me-2"
                      />
                      <Button variant="primary" type="submit">
                        <i className="bi bi-send"></i>
                      </Button>
                    </div>
                  </Form>
                </Card.Footer>
              </Card>
            ) : (
              <Card className="h-100 d-flex align-items-center justify-content-center">
                <div className="text-center">
                  <i className="bi bi-chat-dots fs-1 text-muted mb-3"></i>
                  <h4>Select a conversation</h4>
                  <p className="text-muted">Choose a conversation from the list to start messaging</p>
                </div>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Messages;
