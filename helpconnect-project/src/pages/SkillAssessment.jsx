import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, ProgressBar, Alert } from 'react-bootstrap';

const SkillAssessment = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentTest, setCurrentTest] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testResults, setTestResults] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  const categories = [
    {
      id: 'web-development',
      name: 'Web Development',
      icon: 'bi-code-slash',
      tests: ['React.js', 'Node.js', 'JavaScript', 'HTML/CSS', 'Full Stack'],
      difficulty: ['Beginner', 'Intermediate', 'Advanced'],
      duration: '45 minutes',
      questions: 25
    },
    {
      id: 'design',
      name: 'Design',
      icon: 'bi-palette',
      tests: ['UI/UX Design', 'Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Brand Identity'],
      difficulty: ['Beginner', 'Intermediate', 'Advanced'],
      duration: '30 minutes',
      questions: 20
    },
    {
      id: 'digital-marketing',
      name: 'Digital Marketing',
      icon: 'bi-megaphone',
      tests: ['SEO', 'Google Ads', 'Social Media Marketing', 'Content Marketing', 'Analytics'],
      difficulty: ['Beginner', 'Intermediate', 'Advanced'],
      duration: '40 minutes',
      questions: 30
    },
    {
      id: 'data-science',
      name: 'Data Science',
      icon: 'bi-graph-up',
      tests: ['Python', 'Machine Learning', 'SQL', 'Data Visualization', 'Statistics'],
      difficulty: ['Beginner', 'Intermediate', 'Advanced'],
      duration: '60 minutes',
      questions: 35
    }
  ];

  const sampleTest = {
    id: 'react-intermediate',
    name: 'React.js Intermediate',
    category: 'Web Development',
    duration: 45,
    totalQuestions: 25,
    questions: [
      {
        id: 1,
        question: 'What is the purpose of useEffect hook in React?',
        type: 'multiple-choice',
        options: [
          'To manage component state',
          'To perform side effects in functional components',
          'To create custom hooks',
          'To handle form submissions'
        ],
        correct: 1
      },
      {
        id: 2,
        question: 'Which of the following is the correct way to update state in React?',
        type: 'multiple-choice',
        options: [
          'this.state.count = 5',
          'setState({count: 5})',
          'updateState({count: 5})',
          'state.count = 5'
        ],
        correct: 1
      },
      {
        id: 3,
        question: 'What is JSX?',
        type: 'multiple-choice',
        options: [
          'A JavaScript library',
          'A syntax extension for JavaScript',
          'A CSS framework',
          'A database query language'
        ],
        correct: 1
      }
    ]
  };

  const freelancerResults = [
    {
      id: 1,
      name: 'DevMaster Pro',
      avatar: 'https://via.placeholder.com/50x50',
      test: 'React.js Advanced',
      score: 95,
      percentile: 98,
      badge: 'Expert',
      completedDate: '2024-01-15',
      skills: ['React', 'Redux', 'TypeScript']
    },
    {
      id: 2,
      name: 'Sarah Design',
      avatar: 'https://via.placeholder.com/50x50',
      test: 'UI/UX Design Advanced',
      score: 92,
      percentile: 95,
      badge: 'Expert',
      completedDate: '2024-01-10',
      skills: ['Figma', 'Adobe XD', 'User Research']
    },
    {
      id: 3,
      name: 'Marketing Guru',
      avatar: 'https://via.placeholder.com/50x50',
      test: 'SEO Intermediate',
      score: 88,
      percentile: 85,
      badge: 'Proficient',
      completedDate: '2024-01-08',
      skills: ['SEO', 'Google Analytics', 'Content Strategy']
    }
  ];

  const startTest = (category, testName) => {
    setCurrentTest({
      ...sampleTest,
      name: testName,
      category: category.name
    });
    setCurrentQuestion(0);
    setAnswers({});
    setTimeRemaining(sampleTest.duration * 60); // Convert to seconds
  };

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < currentTest.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      submitTest();
    }
  };

  const submitTest = () => {
    // Calculate score
    let correct = 0;
    currentTest.questions.forEach(question => {
      if (answers[question.id] === question.correct) {
        correct++;
      }
    });
    
    const score = Math.round((correct / currentTest.questions.length) * 100);
    const percentile = Math.min(95, score + Math.random() * 10);
    
    setTestResults({
      score,
      percentile: Math.round(percentile),
      correct,
      total: currentTest.questions.length,
      badge: score >= 90 ? 'Expert' : score >= 70 ? 'Proficient' : 'Beginner'
    });
    setCurrentTest(null);
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Expert': return 'success';
      case 'Proficient': return 'primary';
      case 'Beginner': return 'warning';
      default: return 'secondary';
    }
  };

  if (testResults) {
    return (
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col lg={6}>
            <Card className="text-center">
              <Card.Body className="py-5">
                <i className="bi bi-trophy fs-1 text-warning mb-3"></i>
                <h3>Test Completed!</h3>
                <h4 className="text-success mb-3">Score: {testResults.score}%</h4>
                <Badge bg={getBadgeColor(testResults.badge)} className="fs-6 mb-3">
                  {testResults.badge} Level
                </Badge>
                <p className="text-muted mb-4">
                  You scored better than {testResults.percentile}% of test takers
                </p>
                <div className="mb-4">
                  <p>Correct Answers: {testResults.correct}/{testResults.total}</p>
                  <ProgressBar 
                    now={testResults.score} 
                    variant={testResults.score >= 70 ? 'success' : 'warning'}
                  />
                </div>
                <div className="d-grid gap-2">
                  <Button variant="primary" onClick={() => setTestResults(null)}>
                    Take Another Test
                  </Button>
                  <Button variant="outline-primary">
                    Add to Profile
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  if (currentTest) {
    const question = currentTest.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentTest.questions.length) * 100;

    return (
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card>
              <Card.Header>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{currentTest.name}</h5>
                  <Badge bg="primary">
                    Question {currentQuestion + 1} of {currentTest.questions.length}
                  </Badge>
                </div>
                <ProgressBar now={progress} className="mt-2" />
              </Card.Header>
              <Card.Body className="py-4">
                <h4 className="mb-4">{question.question}</h4>
                <div className="d-grid gap-2">
                  {question.options.map((option, index) => (
                    <Button
                      key={index}
                      variant={answers[question.id] === index ? 'primary' : 'outline-secondary'}
                      className="text-start p-3"
                      onClick={() => handleAnswer(question.id, index)}
                    >
                      <strong>{String.fromCharCode(65 + index)}.</strong> {option}
                    </Button>
                  ))}
                </div>
              </Card.Body>
              <Card.Footer>
                <div className="d-flex justify-content-between">
                  <Button 
                    variant="outline-secondary"
                    disabled={currentQuestion === 0}
                    onClick={() => setCurrentQuestion(currentQuestion - 1)}
                  >
                    Previous
                  </Button>
                  <Button 
                    variant="primary"
                    onClick={nextQuestion}
                    disabled={answers[question.id] === undefined}
                  >
                    {currentQuestion === currentTest.questions.length - 1 ? 'Submit Test' : 'Next'}
                  </Button>
                </div>
              </Card.Footer>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <div className="py-4">
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="mb-3">
            <i className="bi bi-clipboard-check text-primary me-2"></i>
            Skill Assessment Tests
          </h2>
          <p className="text-muted">
            Verify your skills with comprehensive testing and earn certificates
          </p>
        </div>

        {/* Benefits */}
        <Row className="mb-5">
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-award fs-1 text-success mb-3"></i>
                <h5>Earn Certificates</h5>
                <p className="text-muted">Get verified certificates to showcase your expertise</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-graph-up-arrow fs-1 text-primary mb-3"></i>
                <h5>Boost Profile Ranking</h5>
                <p className="text-muted">Higher test scores improve your profile visibility</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} className="mb-3">
            <Card className="text-center h-100 border-0">
              <Card.Body>
                <i className="bi bi-people fs-1 text-warning mb-3"></i>
                <h5>Build Trust</h5>
                <p className="text-muted">Clients can see your verified skills and expertise level</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Test Categories */}
        <h4 className="mb-4">Choose a Category</h4>
        <Row className="mb-5">
          {categories.map((category) => (
            <Col lg={6} className="mb-4" key={category.id}>
              <Card className="h-100">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <i className={`${category.icon} fs-2 text-primary me-3`}></i>
                    <div>
                      <h5 className="mb-1">{category.name}</h5>
                      <p className="text-muted mb-0">
                        {category.questions} questions • {category.duration}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <h6>Available Tests:</h6>
                    {category.tests.slice(0, 3).map((test, index) => (
                      <Badge key={index} bg="light" text="dark" className="me-1 mb-1">
                        {test}
                      </Badge>
                    ))}
                    {category.tests.length > 3 && (
                      <Badge bg="secondary">+{category.tests.length - 3} more</Badge>
                    )}
                  </div>

                  <div className="mb-3">
                    <h6>Difficulty Levels:</h6>
                    {category.difficulty.map((level, index) => (
                      <Badge key={index} bg="outline-primary" className="me-1">
                        {level}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    variant="primary"
                    className="w-100"
                    onClick={() => startTest(category, category.tests[0])}
                  >
                    Start Test
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Top Performers */}
        <Card>
          <Card.Header>
            <h5 className="mb-0">
              <i className="bi bi-trophy me-2"></i>
              Top Performers
            </h5>
          </Card.Header>
          <Card.Body>
            {freelancerResults.map((result) => (
              <div key={result.id} className="d-flex align-items-center justify-content-between py-3 border-bottom">
                <div className="d-flex align-items-center">
                  <img
                    src={result.avatar}
                    alt={result.name}
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-1">{result.name}</h6>
                    <p className="text-muted mb-1">{result.test}</p>
                    <div>
                      {result.skills.map((skill, index) => (
                        <Badge key={index} bg="light" text="dark" className="me-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-end">
                  <div className="d-flex align-items-center mb-1">
                    <Badge bg={getBadgeColor(result.badge)} className="me-2">
                      {result.badge}
                    </Badge>
                    <strong className="text-success">{result.score}%</strong>
                  </div>
                  <small className="text-muted">
                    {result.percentile}th percentile • {result.completedDate}
                  </small>
                </div>
              </div>
            ))}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default SkillAssessment;
