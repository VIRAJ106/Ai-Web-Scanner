import test from 'node:test';
import assert from 'node:assert/strict';
import { newestScansFirst } from '../scanner/scan-history.ts';

test('sorts scan history newest first without changing stored order', () => {
  const scans = [
    { id: 'old', created_at: '2026-01-01T00:00:00Z' },
    { id: 'new', created_at: '2026-06-01T00:00:00Z' },
    { id: 'middle', created_at: '2026-03-01T00:00:00Z' },
  ];
  assert.deepEqual(newestScansFirst(scans).map(s => s.id), ['new', 'middle', 'old']);
  assert.deepEqual(scans.map(s => s.id), ['old', 'new', 'middle']);
});

test('handles equal timestamps and invalid legacy dates deterministically', () => {
  const scans = [
    { id: 'invalid', created_at: 'unknown' },
    { id: 'first', created_at: '2026-01-01T00:00:00Z' },
    { id: 'second', created_at: '2026-01-01T00:00:00Z' },
    { id: 'another-invalid', created_at: '' },
  ];
  assert.deepEqual(newestScansFirst(scans).map(s => s.id), ['second', 'first', 'another-invalid', 'invalid']);
  assert.deepEqual(newestScansFirst([]), []);
});
