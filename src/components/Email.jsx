import { Button } from 'react-bootstrap';

const buildEmail = (firstName, lastName) =>
  `${lastName}.${firstName}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z.-]/g, '')
    .toLowerCase() + '@gmail.com';

function Email({ firstName, lastName }) {
  const email = buildEmail(firstName, lastName);

  return (
    <Button
      as="a"
      href={`mailto:${email}`}
      variant="outline-primary"
      className="button-outline"
    >
      Envoyer un Mail
    </Button>
  );
}

export default Email;
