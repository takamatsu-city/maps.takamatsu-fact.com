import { expression } from '@maplibre/maplibre-gl-style-spec';
import { getCustomStyle } from './mapStyling';
import { CatalogDataItem } from '../api/catalog';

const colorOf = (id: string, prop: 'fillColor' | 'outlineColor', properties: Record<string, string>) => {
  const style = getCustomStyle({ id } as CatalogDataItem)![0];
  const parsed = expression.createExpression(style[prop] as any);
  if (parsed.result === 'error') throw new Error(JSON.stringify(parsed.value));
  return parsed.value
    .evaluate({ zoom: 14 }, { type: 'Polygon', properties } as any)
    .toString();
};

// タイルの区域名とスタイルの区域名がずれると、白で塗られて区域の種類が分からなくなる。
describe('景観計画区域の色', () => {
  const zones = [
    '栗林公園周辺景観形成重点地区',
    '屋島景観形成重点地区',
    '仏生山歴史街道景観形成重点地区',
    '都市軸沿道景観形成重点地区（Ａ地区）',
    '都市軸沿道景観形成重点地区（Ｂ地区）',
    '都市軸沿道景観形成重点地区（Ｃ地区）',
    '讃岐国分寺跡周辺景観形成重点地区',
    'サンポート高松周辺景観形成重点地区',
    '玉藻公園周辺景観形成重点地区',
    '海・島しょ景観ゾーン',
    '瀬戸内海景観ゾーン',
    '市街地景観ゾーン（住居系）',
    '市街地景観ゾーン（商工系）',
    '田園居住、山地・丘陵地景観ゾーン',
  ];

  test.each(zones)('%s に色が割り当てられている', (zone) => {
    const id = '景観条例・屋外広告物条例/景観計画区域';
    const unknown = { 区域名: '定義されていない区域' };
    expect(colorOf(id, 'fillColor', { 区域名: zone })).not.toBe(colorOf(id, 'fillColor', unknown));
    expect(colorOf(id, 'outlineColor', { 区域名: zone })).not.toBe(colorOf(id, 'outlineColor', unknown));
  });
});
