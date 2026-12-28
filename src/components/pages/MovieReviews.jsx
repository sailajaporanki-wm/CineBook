
import { useParams } from "react-router-dom";
import { Container, Paper, Title, Text } from "@mantine/core";

function MovieReviews() {
  const { id } = useParams();

  return (
    <Container size="lg" py="xl">
      <Paper shadow="sm" p="lg" radius="md">
        <Title order={2}>Movie Reviews</Title>
        <Text mt="sm">
          Reviews for movie ID: {id}
        </Text>
      </Paper>
    </Container>
  );
}

export default MovieReviews;
