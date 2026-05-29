import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export default function MovieCard({
  title,
  description,
  imageUrl,
  onMoreDetails,
}) {
  const cleanDescription = description?.replace(/<[^>]*>/g, "") || "";

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{cleanDescription}</Card.Text>
        <Button variant="primary" onClick={onMoreDetails}>
          More Details
        </Button>
      </Card.Body>
    </Card>
  );
}
