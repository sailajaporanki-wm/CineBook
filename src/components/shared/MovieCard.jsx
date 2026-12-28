import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
  Card,
  Image,
  Badge,
  Text,
  Button,
  Group,
  Stack,
  ActionIcon,
  Center
} from "@mantine/core";
// Stable hue per title so each placeholder poster gets its own colour.
function hueFor(text) {
  let hash = 0;
  for (const ch of text) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
}

function MovieCard({ id, title, genre, rating, language, poster }) {
    const navigate = useNavigate();
  const [isFavourite, setIsFavourite] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const showPoster = poster && !posterFailed;

  const hue = hueFor(title);
  const posterStyle = {
    background: `linear-gradient(150deg, hsl(${hue} 70% 45%), hsl(${(hue + 50) % 360} 60% 18%))`,
  };

  return (
    <article className="movie-card">
     
        <Card>
<Card.Section>
  <div
    style={{
      ...posterStyle,
      position: "relative",
      overflow: "hidden",
    }}
  >
    {showPoster && (
      <Image
        src={poster}
        alt={`${title} poster`}
        w="100%"
        h="auto"
        fit="contain"
        display="block"
        onError={() => setPosterFailed(true)}
      />
    )}

    {!showPoster && (
      <Center h={280} p="md">
        <Text c="white" fw={700} ta="center">
          {title}
        </Text>
      </Center>
    )}

     <Group
  justify="space-between"
  style={{
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
  }}
>
  <Badge color="yellow" variant="filled">
    ★ {rating.toFixed(1)}
  </Badge>

  
  <ActionIcon
  variant="subtle"
  color={isFavourite ? "red" : "white"}
  size="lg"
  onClick={() => setIsFavourite(prev => !prev)}
  aria-label={
    isFavourite ? "Remove from favourites" : "Add to favourites"
  }
  aria-pressed={isFavourite}
>
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill={isFavourite ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
</ActionIcon>
</Group>
  </div>
</Card.Section>
</Card>
      {/* <div className="movie-info">
        <div>
          <h3>{title}</h3>
          <div className="meta">
            <span className="tag">{genre}</span>
            <span className="tag">{language}</span>
          </div>
        </div>
        <button
  type="button"
  className="book-btn"
  onClick={() => navigate(`/movies/${id}`)}
>
  Book tickets
</button>
      </div> */}
      <Stack gap="sm" p="md">
  <Text fw={700} size="lg" c="white">
    {title}
  </Text>

  <Group gap="xs">
    <Badge
      variant="light"
      styles={{
        root: {
          backgroundColor: "#1d2430",
          color: "antiquewhite",
          border: "1px solid #293241",
          textTransform: "none",
          fontWeight: 400,
        },
      }}
    >
      {genre}
    </Badge>

    <Badge
      variant="light"
      styles={{
        root: {
          backgroundColor: "#1d2430",
          color: "antiquewhite",
          border: "1px solid #293241",
          textTransform: "none",
          fontWeight: 400,
        },
      }}
    >
      {language}
    </Badge>
  </Group>

  <Button
    fullWidth
    onClick={() => navigate(`/movies/${id}`)}
    styles={{
      root: {
        backgroundColor: "#f43f5e",
        "&:hover": {
          backgroundColor: "#e63755",
        },
      },
    }}
  >
    Book tickets
  </Button>
</Stack>
    </article>
  );
}

export default MovieCard;
