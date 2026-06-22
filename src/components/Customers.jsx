import { useRef, useState } from 'react';
import { faker } from '@faker-js/faker';
import { Col, Row } from 'react-bootstrap';
import Customer from './Customer';
import CustomerDetails from './CustomerDetails';

const createCustomer = () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    id: faker.string.uuid(),
    firstName,
    lastName,
    phone: faker.phone.number('+33 6 ## ## ## ##'),
    email: `${lastName}.${firstName}`
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z.-]/g, '')
      .toLowerCase() + '@gmail.com',
    avatar: faker.image.avatar(),
    job: faker.person.jobTitle(),
  };
};

function Customers({ selectedCustomer, onSelectCustomer }) {
  const [customersList] = useState(() =>
    Array.from({ length: 100 }, createCustomer)
  );
  const detailsRef = useRef(null);

  const activeCustomer = selectedCustomer ?? customersList[0];

  const handleSelectCustomer = (customerData) => {
    onSelectCustomer(customerData);

    requestAnimationFrame(() => {
      detailsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div ref={detailsRef}>
        <CustomerDetails customer={activeCustomer} />
      </div>

      <Row className="g-4">
        {customersList.map((customerData) => (
          <Col key={customerData.id} sm={6} lg={4} xl={3}>
            <Customer
              data={customerData}
              isSelected={activeCustomer.id === customerData.id}
              onSelect={() => handleSelectCustomer(customerData)}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Customers;
