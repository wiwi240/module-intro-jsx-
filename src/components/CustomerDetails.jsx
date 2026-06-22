import { Card, Col, Row } from 'react-bootstrap';

function CustomerDetails({ customer }) {
  const { firstName, lastName, phone, email, avatar, job } = customer;

  return (
    <Card className="shadow-sm border-0 customer-details">
      <Card.Body className="p-4">
        <Row className="align-items-center g-4">
          <Col md={3} lg={2}>
            <img
              src={avatar}
              alt={`Portrait de ${firstName} ${lastName}`}
              className="details-avatar"
            />
          </Col>
          <Col md={9} lg={10}>
            <p className="eyebrow mb-2">Fiche selectionnee</p>
            <div className="details-heading mb-3">
              <h2 className="h3 mb-2">
                {firstName} {lastName}
              </h2>
              <span className="details-chip">Client selectionne</span>
            </div>
            <div className="details-grid">
              <div className="details-item">
                <span className="details-label">Metier</span>
                <p className="mb-0">{job}</p>
              </div>
              <div className="details-item">
                <span className="details-label">Telephone</span>
                <p className="mb-0">{phone}</p>
              </div>
              <div className="details-item">
                <span className="details-label">Email</span>
                <p className="mb-0">{email}</p>
              </div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default CustomerDetails;
