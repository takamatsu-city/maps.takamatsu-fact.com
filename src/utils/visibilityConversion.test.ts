import displayConversion from './visibilityConversion';
import { CatalogFeature } from '../api/catalog';

const feature = (cls: string, properties: Record<string, unknown>) => ({
  catalog: { type: 'DataItem', id: cls, class: cls },
  properties: { class: cls, ...properties },
} as unknown as CatalogFeature);

describe('詳細表示項目の日本語化', () => {
  // 2024-03 にデータへ利用可能日・開始時刻・終了時刻が追加されたが、表示項目が 5 つのままだった
  test('自転車保管所は利用可能日・開始時刻・終了時刻も表示する', () => {
    const result = displayConversion(feature('自転車保管所', {
      '#property': '自転車保管所',
      name: '高松市立錦町自転車保管所',
      address: '高松市錦町二丁目4-4',
      telephoneNumber: '087-822-4538',
      referenceObject: 'http://www.city.takamatsu.kagawa.jp/',
      note: '',
      availableDate: '火水木金土',
      startTime: '10:30',
      endTime: '19:00',
    }));

    expect(result.properties).toEqual({
      '名称': '高松市立錦町自転車保管所',
      '住所': '高松市錦町二丁目4-4',
      '電話番号': '087-822-4538',
      '参照先': 'http://www.city.takamatsu.kagawa.jp/',
      '備考': '',
      '利用可能日': '火水木金土',
      '開始時刻': '10:30',
      '終了時刻': '19:00',
    });
  });
});
