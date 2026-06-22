import { useState } from 'react';
import { faker } from '@faker-js/faker';
import { Col, Row } from 'react-bootstrap';
import CustomerCard from './CustomerCard';
import CustomerDetails from './CustomerDetails';

const formatEmail = (firstName, lastName) =>
  `${firstName}.${lastName}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z.-]/g, '')
    .toLowerCase() + '@gmail.com';

const createCustomer = () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    id: faker.string.uuid(),
    firstName,
    lastName,
    phone: faker.phone.number('+33 6 ## ## ## ##'),
    email: formatEmail(firstName, lastName),
    avatar: faker.image.avatar(),
    job: faker.person.jobTitle(),
  };
};

function Customers({ selectedCustomer, onSelectCustomer }) {
  const [customersList] = useState(() =>
    Array.from({ length: 100 }, createCustomer)
  );

  const activeCustomer = selectedCustomer ?? customersList[0];

  return (
    <div className="d-flex flex-column gap-4">
      <CustomerDetails customer={activeCustomer} />

      <Row className="g-4">
        {customersList.map((customerData) => (
          <Col key={customerData.id} sm={6} lg={4} xl={3}>
            <CustomerCard
              customer={customerData}
              isSelected={activeCustomer.id === customerData.id}
              onSelect={() => onSelectCustomer(customerData)}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Customers;
