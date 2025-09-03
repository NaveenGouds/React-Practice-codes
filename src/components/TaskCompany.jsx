import React, { useState, useEffect } from 'react';


const TaskCompany = () => {

  const [inputText, setInputText] = useState('');
  const [queue, setQueue] = useState([]);
  const [displayedText, setDisplayedText] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (queue.length > 0) {
        setDisplayedText(queue[0]);
        setQueue(queue.slice(1));
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [queue]);

  const handleAdd = () => {
    if (inputText.trim() !== '') {
      setQueue([...queue, inputText.trim()]);
      setInputText('');
    }
  };

  const handleEnd = () => {
    if (queue.length === 0) {
      setShowModal(true);
    } else {
      const waitAndDisplaySuccess = setInterval(() => {
        if (queue.length === 0) {
          setShowModal(true);
          clearInterval(waitAndDisplaySuccess);
        }
      }, 1000);
    }
  };

  const handleReset = () => {
    setInputText('');
    setQueue([]);
    setDisplayedText('');
  };

  return (
    <div>
      <header className="header">Header</header>
      <Container className="mt-5">
        <Row>
          <Col md={6}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="form-control mb-3"
              placeholder="Enter text"
            />
            <Button onClick={handleAdd} className="mb-3">
              Add
            </Button>
            <div className="view-component">{displayedText}</div>
          </Col>
          <Col md={6}>
            <Button onClick={handleEnd} className="mb-3">
              End
            </Button>
            <Button onClick={handleReset}>Reset</Button>
          </Col>
        </Row>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {queue.length === 0 ? 'Queue is empty.' : 'Queue is now empty.'}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TaskCompany;
