import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregateAdminAnalytics } from '../services/analyticsService.js';

const serviceMap = new Map([['srv-one', { id: 'srv-one', category: 'Plumbing' }]]);
const serviceLookup = id => serviceMap.get(id);

test('admin analytics aggregates statuses, Dhaka day buckets, stored completed totals, and references', () => {
  const result = aggregateAdminAnalytics({
    now: new Date('2026-12-05T05:00:00Z'), // 11:00 in Dhaka
    bookings: [
      { status: 'completed', createdAt: '2026-12-04T18:30:00Z', serviceId: 'srv-one', pricing: { totalAmount: 1230, platformFee: 80 } },
      { status: 'requested', createdAt: '2026-12-04T20:00:00Z', serviceId: 'missing', pricing: { totalAmount: 500, platformFee: 50 } },
      { status: 'completed', createdAt: 'invalid-date', serviceId: 'srv-one', pricing: { totalAmount: 900, platformFee: 90 } }
    ],
    providers: [{ approvalStatus: 'approved' }, { approvalStatus: 'pending' }, { approvalStatus: 'pending' }],
    complaints: [{ status: 'open' }, { status: 'resolved' }, { status: 'open' }],
    getServiceById: serviceLookup
  });

  assert.deepEqual(result.bookingsByStatus, [{ status: 'completed', count: 2 }, { status: 'requested', count: 1 }]);
  assert.equal(result.bookingsPerDay.length, 14);
  assert.equal(result.bookingsPerDay[0].date, '2026-11-22');
  assert.equal(result.bookingsPerDay.at(-1).date, '2026-12-05');
  assert.equal(result.bookingsPerDay.find(day => day.date === '2026-12-05').count, 2);
  assert.ok(result.bookingsPerDay.some(day => day.count === 0));
  assert.deepEqual(result.revenuePerDay.find(day => day.date === '2026-12-05'), {
    date: '2026-12-05', grossValue: 1230, platformCommission: 80
  });
  assert.deepEqual(result.bookingsByCategory, [{ category: 'Plumbing', count: 2 }, { category: 'Uncategorized', count: 1 }]);
  assert.deepEqual(result.providersByStatus, [{ status: 'approved', count: 1 }, { status: 'pending', count: 2 }]);
  assert.deepEqual(result.complaintsByStatus, [{ status: 'open', count: 2 }, { status: 'resolved', count: 1 }]);
});

test('admin analytics safely returns zero-filled days and empty status groups for empty data', () => {
  const result = aggregateAdminAnalytics({ bookings: [], providers: [], complaints: [], getServiceById: serviceLookup, now: new Date('2026-12-05T05:00:00Z') });
  assert.deepEqual(result.bookingsByStatus, []);
  assert.equal(result.bookingsPerDay.length, 14);
  assert.ok(result.bookingsPerDay.every(day => day.count === 0));
  assert.ok(result.revenuePerDay.every(day => day.grossValue === 0 && day.platformCommission === 0));
  assert.deepEqual(result.bookingsByCategory, []);
  assert.deepEqual(result.providersByStatus, []);
  assert.deepEqual(result.complaintsByStatus, []);
});

