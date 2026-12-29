import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { Container, Grid, Tabs, TextInput, SimpleGrid, Button, Stack, Alert } from "@mantine/core";
import { useForm } from "@mantine/form";

import { createBooking } from "../../services/bookingService";
import { formatINR, formatShowDate, getSeatType, formatBookingId } from "../../data/bookingOptions";
import classes from "./Payment.module.css";

const inputClassNames = { input: classes.input, label: classes.inputLabel };

const formatCardNumber = (value) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

const isExpiryValid = (value) => {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
};

function OrderSummary({ booking }) {
  const seat = getSeatType(booking.seatType);
  return (
    <div className={classes.panel}>
      <div className={classes.summaryMovie}>
        {booking.poster && <img className={classes.summaryPoster} src={booking.poster} alt="" />}
        <div>
          <div className={classes.summaryTitle}>{booking.movieTitle}</div>
          <div className={classes.summaryMeta}>
            {booking.genre} · {booking.language}
          </div>
        </div>
      </div>

      <Stack gap={8}>
        <div className={classes.row}>
          <span>Date</span>
          <span>{formatShowDate(booking.date)}</span>
        </div>
        <div className={classes.row}>
          <span>Showtime</span>
          <span>{booking.showtime}</span>
        </div>
        <div className={classes.row}>
          <span>Seats</span>
          <span>
            {booking.tickets} × {seat?.label}
          </span>
        </div>
        <div className={classes.row}>
          <span>Booked by</span>
          <span>{booking.name}</span>
        </div>
      </Stack>

      <div className={classes.divider} />

      <Stack gap={8}>
        <div className={classes.row}>
          <span>Tickets</span>
          <span>{formatINR(booking.subtotal)}</span>
        </div>
        <div className={classes.row}>
          <span>Convenience fee</span>
          <span>{formatINR(booking.fee)}</span>
        </div>
      </Stack>

      <div className={classes.divider} />

      <div className={classes.total}>
        <span>Total</span>
        <strong>{formatINR(booking.total)}</strong>
      </div>
    </div>
  );
}

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  const form = useForm({
    mode: "controlled",
    initialValues: {
      method: "card",
      cardNumber: "",
      cardName: "",
      expiry: "",
      cvv: "",
      upiId: "",
    },
    validate: (values) =>
      values.method === "card"
        ? {
            cardNumber:
              values.cardNumber.replace(/\s/g, "").length === 16 ? null : "Enter a 16-digit card number",
            cardName: values.cardName.trim().length >= 2 ? null : "Enter the name on the card",
            expiry: isExpiryValid(values.expiry) ? null : "Enter a valid future expiry (MM/YY)",
            cvv: /^\d{3,4}$/.test(values.cvv) ? null : "Enter the 3 or 4 digit CVV",
          }
        : {
            upiId: /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(values.upiId.trim())
              ? null
              : "Enter a valid UPI ID (e.g. name@bank)",
          },
  });

  if (!booking) {
    return <Navigate to="/" replace />;
  }

  const handlePay = async (values) => {
    setProcessing(true);
    setError("");
    try {
      // Simulated payment processing — no real charge is made.
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // Only booking details are saved; card / UPI details never leave this page.
      const saved = await createBooking({
        ...booking,
        paymentMethod: values.method,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      });
      setConfirmed(saved);
    } catch (err) {
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (confirmed) {
    return (
      <main className={classes.page}>
        <Container size="lg">
          <div className={classes.success}>
            <div className={classes.successIcon}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h1 className={classes.heading} style={{ marginBottom: 4 }}>
              Booking confirmed!
            </h1>
            <p style={{ color: "var(--text-muted)" }}>
              Your tickets are booked. A confirmation has been sent to {booking.email}.
            </p>
            <div className={classes.bookingId}>Booking ID: {formatBookingId(confirmed.id)}</div>
            <div className={classes.successPanel}>
              <OrderSummary booking={booking} />
            </div>
            <Button size="md" onClick={() => navigate("/", { replace: true })}>
              Back to home
            </Button>
          </div>
        </Container>
      </main>
    );
  }

  const handleCardNumber = (event) =>
    form.setFieldValue("cardNumber", formatCardNumber(event.currentTarget.value));
  const handleExpiry = (event) => form.setFieldValue("expiry", formatExpiry(event.currentTarget.value));
  const handleCvv = (event) =>
    form.setFieldValue("cvv", event.currentTarget.value.replace(/\D/g, "").slice(0, 4));

  return (
    <main className={classes.page}>
      <Container size="lg">
        <button type="button" className={classes.back} onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back
        </button>
        <h1 className={classes.heading}>Complete your payment</h1>

        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <form className={classes.panel} onSubmit={form.onSubmit(handlePay)} noValidate>
              <div className={classes.panelTitle}>Payment method</div>

              <Tabs
                value={form.values.method}
                onChange={(value) => {
                  form.setFieldValue("method", value);
                  form.clearErrors();
                }}
                variant="unstyled"
                classNames={{ list: classes.tabList, tab: classes.tab }}
              >
                <Tabs.List>
                  <Tabs.Tab value="card">Card</Tabs.Tab>
                  <Tabs.Tab value="upi">UPI</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="card">
                  <Stack gap="sm">
                    <TextInput
                      label="Card number"
                      placeholder="1234 5678 9012 3456"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      classNames={{ ...inputClassNames, input: `${classes.input} ${classes.mono}` }}
                      {...form.getInputProps("cardNumber")}
                      onChange={handleCardNumber}
                    />
                    <TextInput
                      label="Name on card"
                      placeholder="As printed on the card"
                      autoComplete="cc-name"
                      classNames={inputClassNames}
                      {...form.getInputProps("cardName")}
                    />
                    <SimpleGrid cols={2} spacing="sm">
                      <TextInput
                        label="Expiry"
                        placeholder="MM/YY"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        classNames={{ ...inputClassNames, input: `${classes.input} ${classes.mono}` }}
                        {...form.getInputProps("expiry")}
                        onChange={handleExpiry}
                      />
                      <TextInput
                        label="CVV"
                        placeholder="•••"
                        type="password"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        classNames={{ ...inputClassNames, input: `${classes.input} ${classes.mono}` }}
                        {...form.getInputProps("cvv")}
                        onChange={handleCvv}
                      />
                    </SimpleGrid>
                  </Stack>
                </Tabs.Panel>

                <Tabs.Panel value="upi">
                  <TextInput
                    label="UPI ID"
                    placeholder="yourname@bank"
                    autoComplete="off"
                    classNames={inputClassNames}
                    {...form.getInputProps("upiId")}
                  />
                </Tabs.Panel>
              </Tabs>

              {error && (
                <Alert color="red" variant="light" mt="md" title="Payment failed">
                  {error}
                </Alert>
              )}

              <Button type="submit" fullWidth loading={processing} className={classes.payButton}>
                Pay {formatINR(booking.total)}
              </Button>

              <div className={classes.demoNote}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                Demo payment — no real charge is made and card details are not stored.
              </div>
            </form>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <OrderSummary booking={booking} />
          </Grid.Col>
        </Grid>
      </Container>
    </main>
  );
}

export default Payment;
