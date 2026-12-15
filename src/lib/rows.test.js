import { projectAsItem } from './rows';
import { PROJECT_BRAND } from './pricing';

test('a project item matches like a catalogue row: UAE at its ex-VAT price, every market', () => {
  const p = {
    item_code: 'PRJT-ATLAS-01', project_item_name: 'Atlas Fleet Comms Kit',
    cost: 320, cost_currency: 'EUR', msrp_aed_inc_vat: 830, msrp_aed_ex_vat: 790.48, msrp_sar: 808.7, msrp_qat: 799, msrp_kwd: 66.5,
  };
  const rates = { AED: 1, EUR: 4, SAR: 0.98, QAR: 1.01, KWD: 11.9 };
  expect(projectAsItem(p, rates)).toEqual({
    item_code: 'PRJT-ATLAS-01', item_name: 'Atlas Fleet Comms Kit', brand_code: PROJECT_BRAND, barcode: null,
    msrp_aed: 790.48, msrp_sar: 808.7, msrp_qat: 799, msrp_kwd: 66.5,
    // 320 EUR = 1,280 AED, in each company's currency
    base_cost_aed: 1280, base_cost_sar: 1306.12, base_cost_qat: 1267.33, base_cost_kwd: 107.56,
  });
});

test('a project item with no price yet has nulls, not zeros', () => {
  expect(projectAsItem({ item_code: 'PRJT-X' })).toMatchObject({ msrp_aed: null, msrp_sar: null, msrp_kwd: null, base_cost_aed: null });
});
