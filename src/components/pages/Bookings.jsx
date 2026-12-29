import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Tabs, SimpleGrid, Skeleton, Alert, Badge, Button } from "@mantine/core";

import { getBookings } from "../../services/bookingService";
import {
  formatINR,
  formatShowDate,
  formatBookingId,
  getSeatType,
  getShowDateTime,
} from "../../data/bookingOptions";
import classes from "./Bookings.module.css";

function BookingTicket({ booking, past }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const seat = getSeatType(booking.seatType);

  return (
    <article className={classes.ticket} data-past={past || undefined}>
      {booking.poster && !posterFailed ? (
        <img
          className={classes.poster}
          src={booking.poster}
          alt={`${booking.movieTitle} poster`}
          loading="lazy"
          onError={() => setPosterFailed(true)}
        />
      ) : (
        <div className={classes.posterFallback}>{booking.movieTitle}</div>
      )}

      <div className={classes.body}>
        <div className={classes.titleRow}>
          <div>
            <div className={classes.title}>{booking.movieTitle}</div>
            <div className={classes.meta}>
              {booking.genre} · {booking.language}
            </div>
          </div>
          <Badge
            variant="light"
            color={past ? "gray" : "green"}
            radius="sm"
            style={{ flexShrink: 0 }}
          >
            {past ? "Watched" : booking.status || "Confirmed"}
          </Badge>
        </div>

        <div className={classes.details}>
          <div>
            <div className={classes.label}>Date</div>
            <div className={classes.value}>{formatShowDate(booking.date)}</div>
          </div>
          <div>
            <div className={classes.label}>Time</div>
            <div className={classes.value}>{booking.showtime}</div>
          </div>
          <div>
            <div className={classes.label}>Seats</div>
            <div className={classes.value}>
              {booking.tickets} × {seat?.label ?? booking.seatType}
            </div>
          </div>
        </div>

        <div className={classes.footer}>
          <span className={classes.bookingId}>
            {formatBookingId(booking.id)} · {booking.paymentMethod === "upi" ? "UPI" : "Card"}
          </span>
          <span className={classes.total}>{formatINR(booking.total)}</span>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className={classes.empty}>
      <div className={classes.emptyTitle}>{title}</div>
      <p style={{ marginBottom: 20 }}>{text}</p>
      <Button component={Link} to="/">
        Browse movies
      </Button>
    </div>
  );
}

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setBookings(await getBookings());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const now = new Date();
  const withTime = bookings
    .filter((b) => b.date && b.showtime)
    .map((b) => ({ ...b, showAt: getShowDateTime(b.date, b.showtime) }));

  // Upcoming: soonest first. Past: most recent first.
  const upcoming = withTime.filter((b) => b.showAt >= now).sort((a, b) => a.showAt - b.showAt);
  const past = withTime.filter((b) => b.showAt < now).sort((a, b) => b.showAt - a.showAt);

  const renderList = (list, isPast) => (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
      {list.map((booking) => (
        <BookingTicket key={booking.id} booking={booking} past={isPast} />
      ))}
    </SimpleGrid>
  );

  return (
    <main className={classes.page}>
      <Container size="lg">
        <div className={classes.head}>
          <div>
            <h1 className={classes.heading}>My Bookings</h1>
            <p className={classes.sub}>Your tickets, all in one place.</p>
          </div>
        </div>

        {loading ? (
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} height={170} radius="lg" />
            ))}
          </SimpleGrid>
        ) : error ? (
          <Alert color="red" variant="light" title="Something went wrong">
            {error} Make sure the API is running (<code>npm run server</code>).
          </Alert>
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No bookings yet"
            text="When you book tickets, they'll show up here."
          />
        ) : (
          <Tabs
            defaultValue={upcoming.length > 0 || past.length === 0 ? "upcoming" : "past"}
            variant="unstyled"
            classNames={{ list: classes.tabList, tab: classes.tab }}
          >
            <Tabs.List>
              <Tabs.Tab value="upcoming">
                Upcoming<span className={classes.count}>{upcoming.length}</span>
              </Tabs.Tab>
              <Tabs.Tab value="past">
                Past<span className={classes.count}>{past.length}</span>
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="upcoming">
              {upcoming.length > 0 ? (
                renderList(upcoming, false)
              ) : (
                <EmptyState title="No upcoming shows" text="Pick a movie and grab some seats." />
              )}
            </Tabs.Panel>

            <Tabs.Panel value="past">
              {past.length > 0 ? (
                renderList(past, true)
              ) : (
                <div className={classes.empty}>No past bookings yet.</div>
              )}
            </Tabs.Panel>
          </Tabs>
        )}
      </Container>
    </main>
  );
}

export default Bookings;
