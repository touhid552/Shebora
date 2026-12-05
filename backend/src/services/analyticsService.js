const DHAKA_TIME_ZONE = 'Asia/Dhaka';
function dhakaDateKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: DHAKA_TIME_ZONE,
    year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(date);
  const fields = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${fields.year}-${fields.month}-${fields.day}`;
}

function dateKeyOffset(dateKey, offset) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + offset));
  return date.toISOString().slice(0, 10);
}

function incrementCount(map, key) {
  const normalizedKey = key == null || key === '' ? 'Unknown' : String(key);
  map.set(normalizedKey, (map.get(normalizedKey) || 0) + 1);
}

/** Aggregate admin chart data from the store's existing domain objects. */
export function aggregateAdminAnalytics({ bookings = [], providers = [], complaints = [], getServiceById = () => undefined, now = new Date() } = {}) {
  const statusCounts = new Map();
  const categoryCounts = new Map();
  const providerCounts = new Map();
  const complaintCounts = new Map();
  const today = dhakaDateKey(now);
  const dayBuckets = Array.from({ length: 14 }, (_, index) => {
    const date = dateKeyOffset(today, index - 13);
    return [date, { date, bookings: 0, grossValue: 0, platformCommission: 0 }];
  });
  const daily = new Map(dayBuckets);

  for (const booking of bookings) {
    incrementCount(statusCounts, booking?.status);
    const service = booking?.serviceId ? getServiceById(booking.serviceId) : null;
    incrementCount(categoryCounts, service?.category || 'Uncategorized');

    const date = dhakaDateKey(booking?.createdAt);
    if (date && daily.has(date)) {
      const bucket = daily.get(date);
      bucket.bookings += 1;
      if (booking.status === 'completed') {
        bucket.grossValue += Number(booking.pricing?.totalAmount) || 0;
        bucket.platformCommission += Number(booking.pricing?.platformFee) || 0;
      }
    }
  }

  for (const provider of providers) incrementCount(providerCounts, provider?.approvalStatus);
  for (const complaint of complaints) incrementCount(complaintCounts, complaint?.status);

  return {
    bookingsByStatus: [...statusCounts].map(([status, count]) => ({ status, count })),
    bookingsPerDay: [...daily.values()].map(({ date, bookings: count }) => ({ date, count })),
    revenuePerDay: [...daily.values()].map(({ date, grossValue, platformCommission }) => ({ date, grossValue, platformCommission })),
    bookingsByCategory: [...categoryCounts].map(([category, count]) => ({ category, count })),
    providersByStatus: [...providerCounts].map(([status, count]) => ({ status, count })),
    complaintsByStatus: [...complaintCounts].map(([status, count]) => ({ status, count }))
  };
}

