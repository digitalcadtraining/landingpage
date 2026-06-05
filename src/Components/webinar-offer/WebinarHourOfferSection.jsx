// src/Components/discount/WebinarHourOfferSection.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OFFER, SEATS } from "./offerSchedule";
import { BadgePercent, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

/* ----------------------------
   Helpers
---------------------------- */
function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatINR(n) {
  try {
    return new Intl.NumberFormat("en-IN").format(n);
  } catch {
    return String(n);
  }
}

function getOfferWindow() {
  if (!OFFER.enabled || !OFFER.startsAt) return { start: null, end: null };
  const start = new Date(OFFER.startsAt);
  const end = new Date(start.getTime() + OFFER.durationMinutes * 60 * 1000);
  return { start, end };
}

function getPhase(now, start, end) {
  if (!start || !end) return "NONE";
  if (now < start) return "UPCOMING";
  if (now >= start && now < end) return "ACTIVE";
  return "ENDED";
}

function formatISTTime(dateObj) {
  return dateObj.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getNowPartsInIST(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type)?.value;

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
  };
}

function getISTDateKey(date = new Date()) {
  const { year, month, day } = getNowPartsInIST(date);
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

function getCouponExpiryIST(date = new Date()) {
  const { year, month, day } = getNowPartsInIST(date);

  const hour = OFFER.coupon?.expiresHourIST ?? 23;
  const minute = OFFER.coupon?.expiresMinuteIST ?? 59;

  const utcHour = hour - 5;
  const utcMinute = minute - 30;

  return new Date(Date.UTC(year, month - 1, day, utcHour, utcMinute, 0, 0));
}

/* ----------------------------
   Personal per-user increment
---------------------------- */
const PERSONAL_SEAT_STORAGE_KEY = "dct_offer_section_visit_increment_v2";
const MANUAL_COUPON_STORAGE_KEY = "dct_manual_coupon_state_v2";

function getPersonalSeatIncrement(maxIncrement) {
  if (typeof window === "undefined") return 0;

  try {
    const raw = localStorage.getItem(PERSONAL_SEAT_STORAGE_KEY);
    let increment = raw ? Number(raw) : 0;

    if (!Number.isFinite(increment) || increment < 0) increment = 0;

    increment = Math.min(increment + 1, Math.max(0, maxIncrement));
    localStorage.setItem(PERSONAL_SEAT_STORAGE_KEY, String(increment));
    return increment;
  } catch {
    return 0;
  }
}

/* ----------------------------
   Active special offer logic
---------------------------- */
function getActiveAutoEnrolled(now, start) {
  const earlyAccessSeats = SEATS.earlyAccess || {
    total: 15,
    enrolled: 10,
    label: "EARLY MAY Access Seats",
  };

  const total = Number(earlyAccessSeats.total) || 0;
  const baseEnrolled = Number(earlyAccessSeats.enrolled) || 0;
  const maxVisibleEnrolled = Math.max(0, total - 1);
  const seatsToRelease = Math.max(0, maxVisibleEnrolled - baseEnrolled);

  if (
    !SEATS.autoIncrementDuringActive ||
    !start ||
    !OFFER.durationMinutes ||
    seatsToRelease <= 0
  ) {
    return Math.min(baseEnrolled, maxVisibleEnrolled);
  }

  const offerDurationMs = Number(OFFER.durationMinutes) * 60 * 1000;
  const elapsedMs = Math.max(0, now - start);
  const msPerSeat = offerDurationMs / seatsToRelease;

  let increments = 0;
  if (msPerSeat > 0) increments = Math.floor(elapsedMs / msPerSeat);

  return Math.min(baseEnrolled + increments, maxVisibleEnrolled);
}

function getDisplayedSeats(now, start, phase, personalIncrement = 0) {
  const regularSeats = SEATS.regular || {
    total: 35,
    enrolled: 32,
    label: "Available Seats",
  };

  const earlyAccessSeats = SEATS.earlyAccess || {
    total: 15,
    enrolled: 10,
    label: "EARLY MAY Access Seats",
  };

  if (phase === "UPCOMING") {
    const maxVisibleEnrolled = Math.max(0, earlyAccessSeats.total - 1);
    return {
      total: earlyAccessSeats.total,
      enrolled: Math.min(earlyAccessSeats.enrolled, maxVisibleEnrolled),
      label: earlyAccessSeats.label,
    };
  }

  if (phase === "ACTIVE") {
    return {
      total: earlyAccessSeats.total,
      enrolled: getActiveAutoEnrolled(now, start),
      label: earlyAccessSeats.label,
    };
  }

  const maxVisibleEnrolled = Math.max(0, regularSeats.total - 1);

  return {
    total: regularSeats.total,
    enrolled: Math.min(
      regularSeats.enrolled + personalIncrement,
      maxVisibleEnrolled,
    ),
    label: regularSeats.label,
  };
}

/* ----------------------------
   Manual coupon persistence
---------------------------- */
function getSavedManualCouponState() {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(MANUAL_COUPON_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveManualCouponState(data) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(MANUAL_COUPON_STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

function isCouponStateValidToday(savedState) {
  if (!savedState) return false;
  return savedState.dateKey === getISTDateKey(new Date());
}

/* ----------------------------
   Countdown
---------------------------- */
function CountdownFlipBig({ totalMs, label }) {
  const totalSeconds = Math.max(0, Math.floor(totalMs / 1000));

  const { hh, mm, ss } = useMemo(() => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return { hh: pad2(h), mm: pad2(m), ss: pad2(s) };
  }, [totalSeconds]);

  return (
    <div className="w-full">
      <div className="text-center text-[11px] sm:text-xs font-extrabold tracking-[0.28em] uppercase text-orange-200/80">
        {label}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
        <FlipUnitBig value={hh} />
        <span className="text-white/40 text-2xl sm:text-3xl font-bold">:</span>
        <FlipUnitBig value={mm} />
        <span className="text-white/40 text-2xl sm:text-3xl font-bold">:</span>
        <FlipUnitBig value={ss} />
      </div>
      <div className="mt-3 mx-auto h-px w-40 sm:w-56 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}

function FlipUnitBig({ value }) {
  return (
    <div
      className="relative h-14 w-16 sm:h-16 sm:w-20 overflow-hidden rounded-2xl border shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
      style={{
        backgroundColor: "var(--color-orange-400)",
        borderColor: "rgba(255,255,255,0.25)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/14 to-transparent" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={value}
          initial={{ y: -14, opacity: 0, rotateX: 30 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: 14, opacity: 0, rotateX: -30 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="relative flex h-full w-full items-center justify-center font-extrabold tabular-nums text-white text-2xl sm:text-3xl"
          style={{ transformPerspective: 900 }}
        >
          {value}
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-white/10" />
    </div>
  );
}

/* ----------------------------
   Call Now Flash
---------------------------- */
function CallNowFlash({ phone }) {
  return (
    <a
      href={`tel:${phone}`}
      className="
        mt-5 flex items-center justify-center gap-4
        rounded-2xl border border-orange-400/30
        bg-gradient-to-r from-orange-500/10 via-orange-400/8 to-orange-500/10
        px-5 py-4 backdrop-blur-sm
        transition-all duration-300
        hover:border-orange-400/55 hover:from-orange-500/18 hover:via-orange-400/14 hover:to-orange-500/18
        hover:scale-[1.015]
        group
      "
    >
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: 52, height: 52 }}
      >
        <span
          className="absolute rounded-full border border-orange-400/55"
          style={{
            width: 48,
            height: 48,
            animation: "callRipple 2s ease-out infinite",
          }}
        />
        <span
          className="absolute rounded-full border border-orange-400/38"
          style={{
            width: 48,
            height: 48,
            animation: "callRipple 2s ease-out 0.55s infinite",
          }}
        />
        <span
          className="absolute rounded-full border border-orange-400/22"
          style={{
            width: 48,
            height: 48,
            animation: "callRipple 2s ease-out 1.1s infinite",
          }}
        />

        <span
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-orange-400/40 bg-orange-500/25"
          style={{ animation: "iconGlow 2s ease-in-out infinite" }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-orange-200"
            style={{
              width: 20,
              height: 20,
              animation: "phoneShake 1.8s ease-in-out infinite",
              transformOrigin: "center",
            }}
          >
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.06 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
          </svg>
        </span>
      </div>

      <span className="flex flex-col leading-tight">
        <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.26em] uppercase text-orange-200/75">
          Call Or WhatsApp Now on
        </span>
        <span
          className="mt-0.5 font-extrabold tabular-nums text-white group-hover:text-orange-100 transition-colors"
          style={{
            fontSize: "clamp(1rem, 3vw, 1.22rem)",
            display: "inline-block",
            transformOrigin: "center",
            animation: "numberZoom 1.6s ease-in-out infinite",
          }}
        >
          {phone}
        </span>
      </span>

      <ArrowRight
        className="ml-auto shrink-0 text-orange-300/60 group-hover:text-orange-200 transition-colors"
        style={{ width: 18, height: 18 }}
      />
    </a>
  );
}

/* ----------------------------
   Seats Panel
---------------------------- */
function SeatsAndBatchPanel({ enrolled, total, batchStartText, label }) {
  const seatsLeft = Math.max(total - enrolled, 0);
  const fillPct = total > 0 ? Math.min((enrolled / total) * 100, 100) : 0;

  return (
    <div className="mt-5 rounded-[28px] border border-white/10 bg-white/[0.055] p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
      <div className="text-center text-[11px] sm:text-xs font-extrabold tracking-[0.32em] uppercase text-white/70">
        Batch Starts
      </div>
      <div className="mt-1 text-center text-2xl sm:text-3xl font-extrabold text-white">
        {batchStartText}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 text-sm sm:text-base font-semibold">
        <div className="text-white/85">
          {label}:{" "}
          <span className="text-white font-extrabold">
            {enrolled}/{total}
          </span>
        </div>
        <div className="text-orange-200 font-extrabold text-base sm:text-lg">
          {seatsLeft} left
        </div>
      </div>

      <div className="mt-4 h-3 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-green-500 via-lime-400 to-orange-400"
          style={{ width: `${fillPct}%` }}
        />
      </div>

      <p className="mt-3 text-[12px] sm:text-sm text-white/65">
        Limited seats for quality support.
      </p>
    </div>
  );
}

/* ----------------------------
   Main Section
---------------------------- */
export default function WebinarHourOfferSection() {
  // ✅ Ref attached to the <section> element
  const sectionRef = useRef(null);

  const { start, end } = useMemo(getOfferWindow, []);
  const [now, setNow] = useState(() => new Date());
  const [personalSeatIncrement, setPersonalSeatIncrement] = useState(0);

  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponAppliedAtISO, setCouponAppliedAtISO] = useState(null);

  // ✅ Self-contained hash scroll — runs after THIS component mounts.
  //    Uses window.scrollTo with getBoundingClientRect so it works even
  //    when a parent has overflow:hidden (creates its own scroll container).
  useEffect(() => {
    if (window.location.hash !== "#discount") return;

    const scrollNow = () => {
      const el = sectionRef.current;
      if (!el) return false;

      const top = el.getBoundingClientRect().top + window.pageYOffset - 16; // 16px gap from top

      window.scrollTo({ top, behavior: "smooth" });
      return true;
    };

    // Try immediately, then retry with increasing delays to handle
    // images/fonts/lazy sections that shift layout after mount.
    if (!scrollNow()) {
      const timers = [100, 300, 600, 1000, 1600].map((delay) =>
        setTimeout(scrollNow, delay),
      );
      return () => timers.forEach(clearTimeout);
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const phaseNow = getPhase(new Date(), start, end);

    const seatConfig =
      phaseNow === "UPCOMING" || phaseNow === "ACTIVE"
        ? SEATS.earlyAccess || { total: 15, enrolled: 10 }
        : SEATS.regular || { total: 35, enrolled: 32 };

    const maxIncrement = Math.max(
      0,
      seatConfig.total - 1 - seatConfig.enrolled,
    );

    const increment = getPersonalSeatIncrement(maxIncrement);
    setPersonalSeatIncrement(increment);
  }, [start, end]);

  useEffect(() => {
    const saved = getSavedManualCouponState();

    if (saved && isCouponStateValidToday(saved) && saved.applied === true) {
      setCouponApplied(true);
      setCouponAppliedAtISO(saved.appliedAtISO || new Date().toISOString());
    } else {
      setCouponApplied(false);
      setCouponAppliedAtISO(null);
    }
  }, []);

  const phase = useMemo(() => getPhase(now, start, end), [now, start, end]);

  const displayedSeats = useMemo(
    () => getDisplayedSeats(now, start, phase, personalSeatIncrement),
    [now, start, phase, personalSeatIncrement],
  );

  const showCountdownWindow =
    OFFER.enabled && (phase === "UPCOMING" || phase === "ACTIVE");

  const timeMs = useMemo(() => {
    if (!start || !end) return 0;
    if (phase === "ACTIVE") return end - now;
    if (phase === "UPCOMING") return start - now;
    return 0;
  }, [phase, now, start, end]);

  const couponVisible =
    OFFER.coupon?.enabled && (phase === "ENDED" || phase === "NONE");

  const couponExpiryTime = useMemo(() => {
    return new Date(getCouponExpiryIST(now).getTime() - 60000);
  }, [now]);

  const couponExpired = now >= getCouponExpiryIST(now);

  const couponCanOverrideRegularPrice =
    couponVisible && !couponExpired && couponApplied;

  const isSpecialPriceActive =
    phase === "ACTIVE" || couponCanOverrideRegularPrice;

  const activePrice = isSpecialPriceActive
    ? OFFER.specialOfferPrice
    : OFFER.discountedPrice;

  const activeEmiItems = isSpecialPriceActive
    ? OFFER.specialEmiItems
    : OFFER.regularEmiItems;

  const buttonHref = isSpecialPriceActive
    ? OFFER.specialEnrollLink
    : OFFER.regularEnrollLink;

  const panelGlow =
    phase === "ACTIVE"
      ? "shadow-[0_0_70px_rgba(249,115,22,0.20)]"
      : "shadow-[0_0_70px_rgba(249,115,22,0.12)]";

  const cardBorder = isSpecialPriceActive
    ? "border-orange-500/35"
    : "border-white/12";

  function applyCoupon() {
    if (couponExpired) return;

    const correctCode = (OFFER.coupon?.manualCode || "").trim().toUpperCase();
    const enteredCode = couponInput.trim().toUpperCase();

    if (!correctCode || enteredCode !== correctCode) {
      alert("Invalid code. Please enter the correct discount code.");
      return;
    }

    const appliedAtISO = new Date().toISOString();

    setCouponApplied(true);
    setCouponAppliedAtISO(appliedAtISO);

    saveManualCouponState({
      applied: true,
      appliedAtISO,
      dateKey: getISTDateKey(new Date()),
    });
  }

  const topBadgeText =
    phase === "ACTIVE" ? "LIVE SPECIAL OFFER" : "Fees & Admission Details";

  const priceBadgeText =
    phase === "ACTIVE"
      ? "Special-Hour Offer Activated"
      : couponCanOverrideRegularPrice
        ? `${OFFER.coupon?.offerName || "Special Offer"} Activated`
        : "Today's Best-Career-Choice Price";

  return (
    // ✅ ref={sectionRef} — the scroll target. id="webinar-offer" kept for
    //    in-page anchor clicks (the href="#webinar-offer" buttons).
    <section
      ref={sectionRef}
      id="discount"
      className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6 text-white"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-500/14 blur-3xl" />
      <div className="absolute -bottom-28 -right-24 w-80 h-80 rounded-full bg-purple-500/14 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-4 py-2 text-xs sm:text-sm font-semibold backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-300 opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-300" />
            </span>
            {topBadgeText}
          </div>

          <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Fees & Admission
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
          className={[
            "relative mt-8 sm:mt-10 rounded-3xl overflow-hidden border",
            "border-orange-500/30",
            panelGlow,
          ].join(" ")}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/18 via-slate-950/0 to-orange-500/14" />
          <div className="absolute inset-0 bg-slate-950/78 backdrop-blur-xl" />
          <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-2/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shineWH_2.2s_ease-in-out_infinite]" />

          <div className="relative z-10 p-6 sm:p-8">
            {showCountdownWindow ? (
              <div className="flex items-center justify-center">
                {phase === "ACTIVE" ? (
                  <CountdownFlipBig totalMs={timeMs} label="Offer ends in" />
                ) : (
                  <CountdownFlipBig totalMs={timeMs} label="Offer starts in" />
                )}
              </div>
            ) : null}

            {phase === "ACTIVE" && (
              <div className="flex justify-center">
                <CallNowFlash phone="+91 79775 08768" />
              </div>
            )}

            <SeatsAndBatchPanel
              enrolled={displayedSeats.enrolled}
              total={displayedSeats.total}
              label={displayedSeats.label}
              batchStartText={OFFER.batchStartText}
            />

            {showCountdownWindow && start && end ? (
              <div className="mt-4 mx-auto max-w-md rounded-2xl border border-orange-500/22 bg-orange-500/10 px-4 py-3 text-center">
                <div className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-orange-200">
                  {phase === "ACTIVE" ? "Live Offer Window" : "Offer Window"}
                </div>

                {phase === "UPCOMING" && (
                  <div className="mt-1 text-sm sm:text-base font-semibold text-white">
                    Starts Today{" "}
                    <span className="font-extrabold text-orange-200">
                      {formatISTTime(start)}
                    </span>{" "}
                    • Ends{" "}
                    <span className="font-extrabold text-orange-200">
                      {formatISTTime(end)}
                    </span>
                  </div>
                )}

                {phase === "ACTIVE" && (
                  <div className="mt-1 text-sm sm:text-base font-semibold text-white">
                    Offer is{" "}
                    <span className="text-orange-200 font-extrabold">LIVE</span>{" "}
                    — ends sharp at{" "}
                    <span className="text-orange-200 font-extrabold">
                      {formatISTTime(end)}
                    </span>
                    .
                  </div>
                )}
              </div>
            ) : null}

            {phase === "UPCOMING" && (
              <div className="mt-4 text-center">
                <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-orange-200">
                  ⚡ Upcoming Special Offer Price
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  ₹{formatINR(OFFER.specialOfferPrice)}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="mt-8 sm:mt-10"
        >
          <div className="relative max-w-3xl mx-auto">
            <div
              className="absolute -inset-3 rounded-[36px] blur-3xl opacity-100"
              style={{
                background: isSpecialPriceActive
                  ? "radial-gradient(70% 70% at 50% 28%, rgba(249,115,22,.26), rgba(59,130,246,.14), rgba(168,85,247,.12), transparent 75%)"
                  : "radial-gradient(60% 60% at 50% 40%, rgba(249,115,22,.16), transparent 70%)",
              }}
            />

            <div
              className={[
                "relative overflow-hidden rounded-[34px] border backdrop-blur-sm",
                "shadow-[0_30px_80px_rgba(0,0,0,.55)]",
                "[background-color:var(--color-orange-400)] bg-[linear-gradient(135deg,rgba(0,0,0,0.34),rgba(0,0,0,0.16))]",
                cardBorder,
              ].join(" ")}
            >
              <div className="px-6 sm:px-8 py-5 border-b border-orange-500/18 bg-black/22">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 bg-orange-500/18 border border-orange-500/30">
                    <BadgePercent className="w-4 h-4 text-orange-200" />
                    <span className="text-xs sm:text-sm font-extrabold tracking-[0.20em] uppercase text-orange-200">
                      {priceBadgeText}
                    </span>
                  </div>

                  <div className="rounded-full px-4 py-2.5 bg-black/28 border border-orange-500/22">
                    <span className="text-xs sm:text-sm font-bold text-orange-100">
                      Save ₹
                      {formatINR(Math.max(0, OFFER.actualPrice - activePrice))}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div
                  className={[
                    "rounded-[28px] p-6 sm:p-7 border",
                    isSpecialPriceActive
                      ? "bg-black/45 border-orange-500/30 shadow-[0_0_35px_rgba(249,115,22,0.12)]"
                      : "bg-black/42 border-orange-500/20",
                  ].join(" ")}
                >
                  <div className="text-sm text-white/70">
                    <span className="line-through">
                      ₹{formatINR(OFFER.actualPrice)}
                    </span>
                    <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/70">
                      Actual Fee
                    </span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="mt-3 text-5xl sm:text-6xl font-extrabold text-white leading-none"
                  >
                    ₹{formatINR(activePrice)}
                  </motion.div>

                  <div className="mt-3 text-sm sm:text-base text-white/80">
                    Register with{" "}
                    <span className="font-extrabold text-white">
                      ₹{formatINR(OFFER.registerToFreeze)}
                    </span>{" "}
                    to lock your seat.
                  </div>

                  {couponVisible && !couponApplied && !couponExpired ? (
                    <div className="mt-5 rounded-[22px] border border-white/10 bg-white/[0.05] p-4">
                      <div className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-white/65">
                        Have a discount code?
                      </div>

                      <div className="mt-3 flex flex-col md:flex-row gap-3">
                        <input
                          value={couponInput}
                          onChange={(e) =>
                            setCouponInput(e.target.value.toUpperCase())
                          }
                          placeholder={
                            OFFER.coupon?.inputPlaceholder ||
                            "Paste discount code here"
                          }
                          className="w-full rounded-[20px] border border-white/12 bg-black/35 px-4 py-3.5 text-white placeholder:text-white/35 outline-none focus:border-orange-400/45"
                        />
                        <button
                          type="button"
                          onClick={applyCoupon}
                          className="inline-flex items-center justify-center rounded-[20px] bg-white px-5 py-3.5 text-sm sm:text-base font-extrabold text-slate-900 hover:bg-slate-100 transition min-w-[160px]"
                        >
                          {OFFER.coupon?.applyLabel || "Check Discount"}
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {couponVisible && couponApplied && !couponExpired ? (
                    <div className="mt-5 rounded-[22px] border border-emerald-500/22 bg-emerald-500/10 p-4">
                      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-emerald-200">
                          Applied Code
                        </span>
                      </div>

                      <div className="mt-3 text-base sm:text-lg font-extrabold tracking-[0.08em] text-white break-all">
                        {(OFFER.coupon?.manualCode || "").toUpperCase()}
                      </div>

                      {(() => {
                        const remainingMs = Math.max(
                          0,
                          getCouponExpiryIST(new Date()) - new Date(),
                        );
                        const totalMinutes = Math.floor(remainingMs / 60000);
                        const hours = Math.floor(totalMinutes / 60);
                        const minutes = totalMinutes % 60;

                        return (
                          <>
                            <div className="mt-3 text-sm sm:text-base font-semibold text-emerald-100">
                              🎯 You unlocked today's final discount — you're
                              lucky!
                            </div>

                            <div className="mt-2 text-sm sm:text-base text-white">
                              ⏳ Ends in{" "}
                              <span className="font-extrabold text-orange-200">
                                {hours}h {minutes}m
                              </span>
                            </div>

                            <div className="mt-1 text-xs sm:text-sm text-emerald-50/80">
                              Last chance — price resets after tonight
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ) : null}

                  {couponVisible && couponExpired && !couponApplied ? (
                    <div className="mt-5 rounded-[22px] border border-red-500/20 bg-red-500/10 p-4 text-sm sm:text-base text-red-50">
                      {OFFER.coupon?.expiredMessage ||
                        "This code is no longer valid. Please contact admin to get an active code."}
                    </div>
                  ) : null}
                </div>

                <div className="mt-5 rounded-[26px] bg-black/28 border border-white/12 p-5">
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    🕒 JUNE26 Batch Timings
                  </div>
                  <ul className="mt-3 ml-6 list-disc text-white/90 text-lg leading-8">
                    {OFFER.timeSlots.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                  {OFFER.slotsNote ? (
                    <div className="mt-4 text-sm sm:text-base text-orange-100 font-semibold">
                      {OFFER.slotsNote}
                    </div>
                  ) : null}
                </div>

                {OFFER.emiEnabled && activeEmiItems?.length ? (
                  <div className="mt-5 rounded-[26px] bg-black/28 border border-white/12 p-5">
                    <div className="text-xl sm:text-2xl font-bold text-white">
                      💳 {OFFER.emiHeading || "EMI Plan"}
                    </div>
                    <ul className="mt-3 ml-6 list-disc text-white/90 text-lg leading-8">
                      {activeEmiItems.map((e, idx) => (
                        <li key={idx}>
                          ₹{formatINR(e.amount)} – {e.dateText}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-6">
                  <a
                    href={buttonHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={[
                      "w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-4",
                      "text-base sm:text-lg font-extrabold text-slate-900 bg-white hover:bg-slate-100",
                      "transition-transform duration-300 hover:scale-[1.02]",
                      isSpecialPriceActive
                        ? "animate-[ctaPulseWH_1.25s_ease-in-out_infinite]"
                        : "",
                    ].join(" ")}
                  >
                    {isSpecialPriceActive
                      ? `Lock Offer Price – ₹${formatINR(OFFER.registerToFreeze)} Only`
                      : "Enroll Now"}
                  </a>

                  {showCountdownWindow ? (
                    <div className="mt-4 rounded-[22px] bg-orange-500/12 border border-orange-500/22 p-4 text-center">
                      <p className="text-sm text-white font-semibold">
                        <span className="inline-flex items-center justify-center gap-2">
                          <Sparkles className="w-4 h-4 text-orange-200" />
                          <span className="text-orange-200 font-extrabold">
                            Tip:
                          </span>
                        </span>{" "}
                        Keep this page open — price switches automatically.
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <style>{`
          @keyframes shineWH {
            0%   { transform: translateX(-60%) skewX(-18deg); opacity: 0; }
            18%  { opacity: 1; }
            60%  { opacity: 1; }
            100% { transform: translateX(160%) skewX(-18deg); opacity: 0; }
          }
          @keyframes ctaPulseWH {
            0%,100% { transform: scale(1); }
            50%     { transform: scale(1.03); }
          }
          @keyframes phoneShake {
            0%   { transform: rotate(0deg) scale(1); }
            6%   { transform: rotate(-18deg) scale(1.12); }
            12%  { transform: rotate(18deg) scale(1.12); }
            18%  { transform: rotate(-13deg) scale(1.06); }
            24%  { transform: rotate(13deg) scale(1.06); }
            30%  { transform: rotate(-7deg) scale(1.02); }
            36%  { transform: rotate(7deg) scale(1.02); }
            42%  { transform: rotate(-3deg) scale(1); }
            48%  { transform: rotate(0deg) scale(1); }
            100% { transform: rotate(0deg) scale(1); }
          }
          @keyframes callRipple {
            0%   { transform: scale(1); opacity: 0.75; }
            100% { transform: scale(3); opacity: 0; }
          }
          @keyframes iconGlow {
            0%,100% { box-shadow: 0 0 0px 0px rgba(251,146,60,0); }
            50%     { box-shadow: 0 0 20px 8px rgba(251,146,60,0.32); }
          }
          @keyframes numberZoom {
            0%,100% { transform: scale(1); letter-spacing: 0em; }
            45%     { transform: scale(1.11); letter-spacing: 0.02em; }
            55%     { transform: scale(1.11); letter-spacing: 0.02em; }
          }
        `}</style>
      </div>
    </section>
  );
}
