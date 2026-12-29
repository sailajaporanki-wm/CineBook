import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Modal,
  TextInput,
  NumberInput,
  Chip,
  SegmentedControl,
  SimpleGrid,
  Grid,
  Stack,
  Button,
  Box,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import {
  SEAT_TYPES,
  SHOWTIMES,
  MAX_TICKETS,
  getNextDays,
  calculateTotal,
  formatINR,
} from "../../data/bookingOptions";
import classes from "./BookingModal.module.css";

const inputClassNames = { input: classes.input, label: classes.inputLabel };
const chipClassNames = { label: classes.chipLabel, iconWrapper: classes.chipIconWrapper };

function BookingModal({ opened, onClose, movie }) {
  const navigate = useNavigate();
  const days = useMemo(() => getNextDays(7), []);

  const form = useForm({
    mode: "controlled",
    initialValues: {
      name: "",
      email: "",
      phone: "",
      date: days[0].value,
      showtime: "",
      seatType: "classic",
      tickets: 2,
    },
    validate: {
      name: (value) => (value.trim().length >= 2 ? null : "Enter your full name"),
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Enter a valid email"),
      phone: (value) => (/^\d{10}$/.test(value) ? null : "Enter a 10-digit phone number"),
      date: (value) => (value ? null : "Pick a date"),
      showtime: (value) => (value ? null : "Pick a showtime"),
      seatType: (value) => (value ? null : "Pick a seat type"),
      tickets: (value) =>
        Number.isInteger(value) && value >= 1 && value <= MAX_TICKETS
          ? null
          : `Choose 1 to ${MAX_TICKETS} tickets`,
    },
  });

  const { seatType, tickets } = form.values;
  const { subtotal, fee, total } = calculateTotal(seatType, tickets);

  const handleSubmit = (values) => {
    const booking = {
      movieId: movie.id,
      movieTitle: movie.title,
      poster: movie.poster ?? null,
      genre: movie.genre,
      language: movie.language,
      ...values,
      name: values.name.trim(),
      ...calculateTotal(values.seatType, values.tickets),
    };
    onClose();
    navigate("/payment", { state: { booking } });
  };

  const seatData = SEAT_TYPES.map((seat) => ({
    value: seat.value,
    label: (
      <span className={classes.segInner}>
        <span>{seat.label}</span>
        <span className={classes.segPrice}>{formatINR(seat.price)}</span>
      </span>
    ),
  }));

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      classNames={{
        content: classes.content,
        header: classes.header,
        body: classes.body,
        close: classes.close,
      }}
      title={
        <div className={classes.movieHead}>
          {movie.poster && <img className={classes.thumb} src={movie.poster} alt="" />}
          <div>
            <div className={classes.movieTitle}>{movie.title}</div>
            <div className={classes.movieMeta}>
              {movie.genre} · {movie.language}
            </div>
          </div>
        </div>
      }
    >
      <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
        <Stack gap="lg">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            <TextInput
              label="Full name"
              placeholder="Your name"
              autoComplete="name"
              classNames={inputClassNames}
              {...form.getInputProps("name")}
            />
            <TextInput
              label="Phone"
              placeholder="10-digit mobile number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel"
              classNames={inputClassNames}
              {...form.getInputProps("phone")}
            />
            <TextInput
              label="Email"
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
              classNames={inputClassNames}
              style={{ gridColumn: "1 / -1" }}
              {...form.getInputProps("email")}
            />
          </SimpleGrid>

          <Box>
            <div className={classes.sectionLabel}>Show date</div>
            <Chip.Group {...form.getInputProps("date")}>
              <div className={classes.chipRow}>
                {days.map((day) => (
                  <Chip
                    key={day.value}
                    value={day.value}
                    classNames={{ ...chipClassNames, label: `${classes.chipLabel} ${classes.dateChip}` }}
                  >
                    <span className={classes.dateInner}>
                      <span className={classes.dateDay}>{day.day}</span>
                      <span className={classes.dateNum}>{day.date}</span>
                      <span className={classes.dateMonth}>{day.month}</span>
                    </span>
                  </Chip>
                ))}
              </div>
            </Chip.Group>
            {form.errors.date && <div className={classes.error}>{form.errors.date}</div>}
          </Box>

          <Box>
            <div className={classes.sectionLabel}>Showtime</div>
            <Chip.Group {...form.getInputProps("showtime")}>
              <div className={classes.chipRow}>
                {SHOWTIMES.map((time) => (
                  <Chip key={time} value={time} classNames={chipClassNames}>
                    {time}
                  </Chip>
                ))}
              </div>
            </Chip.Group>
            {form.errors.showtime && <div className={classes.error}>{form.errors.showtime}</div>}
          </Box>

          <Grid gutter="sm">
            <Grid.Col span={{ base: 12, sm: 8 }}>
              <div className={classes.sectionLabel}>Seat type</div>
              <SegmentedControl
                fullWidth
                radius="md"
                data={seatData}
                classNames={{
                  root: classes.segRoot,
                  indicator: classes.segIndicator,
                  label: classes.segLabel,
                }}
                {...form.getInputProps("seatType")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <div className={classes.sectionLabel}>Tickets</div>
              <NumberInput
                min={1}
                max={MAX_TICKETS}
                clampBehavior="strict"
                allowDecimal={false}
                allowNegative={false}
                aria-label="Number of tickets"
                classNames={inputClassNames}
                {...form.getInputProps("tickets")}
              />
            </Grid.Col>
          </Grid>

          <div className={classes.summary}>
            <Stack gap={6}>
              <div className={classes.summaryRow}>
                <span>
                  Tickets ({tickets || 0} × {formatINR(calculateTotal(seatType, 1).subtotal)})
                </span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className={classes.summaryRow}>
                <span>Convenience fee</span>
                <span>{formatINR(fee)}</span>
              </div>
            </Stack>
            <div className={classes.summaryTotal}>
              <span>Total</span>
              <strong>{formatINR(total)}</strong>
            </div>
          </div>

          <Button type="submit" fullWidth className={classes.payButton}>
            Pay {formatINR(total)}
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}

export default BookingModal;
