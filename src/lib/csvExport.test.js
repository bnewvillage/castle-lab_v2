import { flattenItem } from './csvExport';

const rates = { AED: 1, EUR: 4.4, SAR: 0.98, QAR: 1.01, KWD: 11.904762 };

test('export row carries employee prices and drops the display-only _margins', () => {
  const row = flattenItem({ item_code: 'X1', exw_cost: 100, cost_currency: 'EUR', shipping_rate: 0, customs_duty_rate: 0, _margins: { uae_margin: 1 } }, rates);
  expect(row._margins).toBeUndefined();
  expect(row.landed_cost_aed).toBe(440);
  expect([row.employee_price_aed, row.employee_price_sar, row.employee_price_qat, row.employee_price_kwd]).toEqual([506, 516, 500, 42.5]);
});

test('an item without a cost exports blank employee prices', () => {
  const row = flattenItem({ item_code: 'X2', exw_cost: null, cost_currency: 'EUR' }, rates);
  expect(row.item_code).toBe('X2');
  expect(row.employee_price_aed).toBeNull();
});
