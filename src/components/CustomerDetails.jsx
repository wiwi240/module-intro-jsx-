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
            <h2 className="h3 mb-3">
              {firstName} {lastName}
            </h2>
            <div className="details-grid">
              <div>
                <span className="details-label">Metier</span>
                <p className="mb-0">{job}</p>
              </div>
              <div>
                <span className="details-label">Telephone</span>
                <p className="mb-0">{phone}</p>
              </div>
              <div>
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
