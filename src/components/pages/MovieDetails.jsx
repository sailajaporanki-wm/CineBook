
import { useParams, Outlet, Link } from "react-router-dom";
import { Container, Paper, Title, Text, Button, Stack } from "@mantine/core";

function MovieDetails() {
  const { id } = useParams();

  return (
    <Container size="lg" py="xl">
      <Paper shadow="sm" p="lg" radius="md">
        <Stack>
          <Title order={2}>Movie Details</Title>

          <Text>Selected Movie ID: {id}</Text>

          <Button
            component={Link}
            to="reviews"
            w="fit-content"
          >
            View Reviews
          </Button>

          <Outlet />
        </Stack>
      </Paper>
    </Container>
  );
}

export default MovieDetails;
