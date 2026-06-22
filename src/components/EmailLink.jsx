import { Button } from 'react-bootstrap';

function EmailLink({ email }) {
  return (
    <Button as="a" href={`mailto:${email}`} variant="outline-primary">
      Envoyer un mail
    </Button>
  );
}

export default EmailLink;
