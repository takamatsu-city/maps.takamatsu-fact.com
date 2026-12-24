import type { DataDrivenPropertyValueSpecification, ExpressionSpecification } from "maplibre-gl";
import { CatalogDataItem } from "../api/catalog";

export const lineWidth_thin: DataDrivenPropertyValueSpecification<number> = [
  "interpolate",
  ["linear"],
  ["zoom"],
  10, .5,
  20, 3,
];

export const lineWidth_bold: DataDrivenPropertyValueSpecification<number> = [
  "interpolate",
  ["linear"],
  ["zoom"],
  12, 1,
  20, 5,
];

export const WEB_COLORS = Object.entries({
  "MediumVioletRed": "199 21 133",
  "DeepPink": "255 20 147",
  "PaleVioletRed": "219 112 147",
  "HotPink": "255 105 180",
  "DarkRed": "139 0 0",
  "Red": "255 0 0",
  "Firebrick": "178 34 34",
  "Crimson": "220 20 60",
  "IndianRed": "205 92 92",
  "Salmon": "250 128 114",
  "DarkSalmon": "233 150 122",
  "OrangeRed": "255 69 0",
  "Tomato": "255 99 71",
  "DarkOrange": "255 140 0",
  "Coral": "255 127 80",
  "Orange": "255 165 0",
  "DarkKhaki": "189 183 107",
  "Gold": "255 215 0",
  "Khaki": "240 230 140",
  "PeachPuff": "255 218 185",
  "Maroon": "128 0 0",
  "Brown": "165 42 42",
  "SaddleBrown": "139 69 19",
  "Sienna": "160 82 45",
  "Chocolate": "210 105 30",
  "DarkGoldenrod": "184 134 11",
  "Peru": "205 133 63",
  "RosyBrown": "188 143 143",
  "Goldenrod": "218 165 32",
  "SandyBrown": "244 164 96",
  "DarkGreen": "0 100 0",
  "Green": "0 128 0",
  "DarkOliveGreen": "85 107 47",
  "ForestGreen": "34 139 34",
  "SeaGreen": "46 139 87",
  "Olive": "128 128 0",
  "OliveDrab": "107 142 35",
  "MediumSeaGreen": "60 179 113",
  "LimeGreen": "50 205 50",
  "Lime": "0 255 0",
  "SpringGreen": "0 255 127",
  "MediumSpringGreen": "0 250 154",
  "DarkSeaGreen": "143 188 143",
  "MediumAquamarine": "102 205 170",
  "YellowGreen": "154 205 50",
  "LawnGreen": "124 252 0",
  "Chartreuse": "127 255 0",
  "GreenYellow": "173 255 47",
  "PaleGreen": "152 251 152",
  "Teal": "0 128 128",
  "DarkCyan": "0 139 139",
  "CadetBlue": "95 158 160",
  "DarkTurquoise": "0 206 209",
  "MediumTurquoise": "72 209 204",
  "Turquoise": "64 224 208",
  "Aqua": "0 255 255",
  "Cyan": "0 255 255",
  "Aquamarine": "127 255 212",
  "MidnightBlue": "25 25 112",
  "Navy": "0 0 128",
  "DarkBlue": "0 0 139",
  "MediumBlue": "0 0 205",
  "Blue": "0 0 255",
  "RoyalBlue": "65 105 225",
  "SteelBlue": "70 130 180",
  "DodgerBlue": "30 144 255",
  "DeepSkyBlue": "0 191 255",
  "CornflowerBlue": "100 149 237",
  "Indigo": "75 0 130",
  "Purple": "128 0 128",
  "DarkMagenta": "139 0 139",
  "DarkViolet": "148 0 211",
  "DarkSlateBlue": "72 61 139",
  "BlueViolet": "138 43 226",
  "DarkOrchid": "153 50 204",
  "Fuchsia": "255 0 255",
  "Magenta": "255 0 255",
  "SlateBlue": "106 90 205",
  "MediumSlateBlue": "123 104 238",
  "MediumOrchid": "186 85 211",
  "MediumPurple": "147 112 219",
  "Orchid": "218 112 214",
  "Violet": "238 130 238",
  "Plum": "221 160 221",
  "Black": "0 0 0",
  "DarkSlateGray": "47 79 79",
  "DimGray": "105 105 105",
  "SlateGray": "112 128 144",
  "Gray": "128 128 128",
  "DarkGray": "169 169 169",
}).map(([key, value]) => {
  const [r, g, b] = value.split(' ').map(val => parseInt(val, 10));
  return `rgb(${r}, ${g}, ${b})`;
});

export type CustomStyle = {
  id: string
  filter?: any
  pattern?: string
  outlineColor?: string | ExpressionSpecification;
  fillColor?: string | ExpressionSpecification;
  lineColor?: string | ExpressionSpecification;
  pointColor?: string | ExpressionSpecification;
  pointLabel?: string
  lineWidth?: any
  opacity?: number
  lineOpacity?: number
  // Polygon の中心にラベルを出すための symbol layer 設定。labelField は属性名を渡す（例: "表示文字列"）。
  labelField?: string
  labelMinZoom?: number
  labelTextSize?: number
}

const AREA_STYLES: { [key: string]: CustomStyle[] } = {
  "第一種低層住居専用地域": [
    {
      id: "/60_40",
      filter: ["all", ["==", "yousekirit", "６／１０以下"], ["==", "kenpeirits", "４／１０以下"]],
      pattern: "first_low_resident_60_40",
      outlineColor: "rgb(156,84,160)",
      lineColor: "rgb(36,190,159)",
    },
    {
      id: "/80_50",
      filter: ["all", ["==", "yousekirit", "８／１０以下"], ["==", "kenpeirits", "５／１０以下"]],
      pattern: "first_low_resident_80_50",
      outlineColor: "rgb(156,84,160)",
      lineColor: "rgb(36,190,159)",
    },
    {
      id: "/100_60",
      filter: ["all", ["==", "yousekirit", "１０／１０以下"], ["==", "kenpeirits", "６／１０以下"]],
      fillColor: "rgb(36,190,159)",
      outlineColor: "rgb(156,84,160)",
      lineColor: "rgb(36,190,159)",
    },
  ],
  "第二種低層住居専用地域": [
    {
      id: "/100_60",
      filter: ["all", ["==", "yousekirit", "１０／１０以下"], ["==", "kenpeirits", "６／１０以下"]],
      outlineColor: "rgb(156,84,160)",
      pattern: "second_low_resident_100_60",
    },
    {
      id: "/150_60",
      filter: ["all", ["==", "yousekirit", "１５／１０以下"], ["==", "kenpeirits", "６／１０以下"]],
      outlineColor: "rgb(156,84,160)",
      fillColor: "rgb(215,237,229)",
    }
  ],
  "第一種中高層住居専用地域": [
    {
      id: "",
      "fillColor": "rgb(198,224,159)",
      "outlineColor": "rgb(156,84,160)",
    }
  ],
  "第二種中高層住居専用地域": [
    {
      id: "",
      "fillColor": "rgb(234,243,220)",
      "outlineColor": "rgb(156,84,160)"
    }
  ],
  "第一種住居地域": [
    {
      id: "",
      "fillColor": "rgb(255,246,152)",
      "outlineColor": "rgb(156,84,160)"
    }
  ],
  "第二種住居地域": [
    {
      id: "",
      "fillColor": "rgb(255,253,237)",
      "outlineColor": "rgb(156,84,160)"
    },
  ],
  "準住居地域": [
    {
      id: "",
      "fillColor": "rgb(251,194,144)",
      "outlineColor": "rgb(156,84,160)"
    }
  ],
  "近隣商業地域": [
    {
      id: "/200_80",
      filter: ["all", ["==", "yousekirit", "２０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      outlineColor: "rgb(179,114,173)",
      pattern: "near_commerce_200_80",
    },
    {
      id: "/300_80",
      filter: ["all", ["==", "yousekirit", "３０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      outlineColor: "rgb(179,114,173)",
      fillColor: "rgb(252,226,225)",
    }
  ],
  "商業地域": [
    {
      id: "/200_80",
      filter: ["all", ["==", "yousekirit", "２０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_200_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/300_80",
      filter: ["all", ["==", "yousekirit", "３０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_300_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/400_80",
      filter: ["all", ["==", "yousekirit", "４０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      fillColor: "rgb(247,166,172)",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/500_80",
      filter: ["all", ["==", "yousekirit", "５０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_500_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/600_80",
      filter: ["all", ["==", "yousekirit", "６０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_600_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/700_80",
      filter: ["all", ["==", "yousekirit", "７０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_700_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
    {
      id: "/800_80",
      filter: ["all", ["==", "yousekirit", "８０／１０以下"], ["==", "kenpeirits", "８／１０以下"]],
      pattern: "commerce_800_80",
      outlineColor: "rgb(179,114,173)",
      lineColor: "rgb(241,93,125)",
    },
  ],
  "準工業地域": [
    {
      id: "",
      "fillColor": "rgb(220,201,225)",
      "outlineColor": "rgb(179,114,173)"
    }
  ],
  "工業地域": [
    {
      id: "",
      "fillColor": "rgb(217,235,248)",
      "outlineColor": "rgb(179,114,173)"
    }
  ],
  "工業専用地域": [
    {
      id: "",
      "fillColor": "rgb(145,201,237)",
      "outlineColor": "rgb(179,114,173)"
    }
  ],
  "都市計画情報/都市計画基本図": [
    {
      id: "",
      lineColor: "rgb(100,100,100)",
      lineWidth: 1,
      pointLabel: "{TextString}"
    }
  ],
  "広域都市機能誘導区域":[
    {
      id: "",
      fillColor: "rgb(255,102,102)",
      outlineColor: "rgb(255,0,0)"
    }
  ],
  "一般都市機能誘導区域":[
    {
      id: "",
      fillColor: "rgb(240,174,126)",
      outlineColor: "rgb(230,121,40)"
    }
  ],
  "居住誘導区域":[
    {
      id: "",
      pattern: "custom:stripe-blue",
      outlineColor: "rgb(139,202,252)"
    }
  ],
  "宅地造成等工事規制区域":[
    {
      id: "",
      fillColor: "rgba(241, 173, 231,0.5)",
      outlineColor: "rgba(241, 173, 231,1)"
    }
  ],
  "特定盛土等規制区域":[
    {
      id: "",
      fillColor: "rgba(152,251,152,0.5)",
      outlineColor: "rgba(152,251,152,1)"
    }
  ],
  "既存盛土等":[
    {
      id: "",
      fillColor: "rgba(124, 237, 241, 0.7)",
      outlineColor: "rgba(124, 237, 241, 1)"
    }
  ],
  "景観条例・屋外広告物条例/景観計画区域": [
    {
      id: "景観形成重点地区",
      opacity: 0.5,
      lineWidth: 2,
      fillColor: [
        "case",
        ["in", "景観形成重点地区", ["get", "区域名"]], "rgb(249,156,112)",
        ["==", ["get", "区域名"], "海・島しょ景観ゾーン"], "rgb(110,222,240)",
        ["==", ["get", "区域名"], "市街地景観ゾーン（住居系）"], "rgb(169,244,154)",
        ["==", ["get", "区域名"], "市街地景観ゾーン（商工系）"], "rgb(196,165,248)",
        ["==", ["get", "区域名"], "田園居住、山地・丘陵地景観ゾーン"], "rgb(242,247,121)",
        // 他の区域と重なるため、下の区域の色が読めるよう薄く塗る
        ["==", ["get", "区域名"], "瀬戸内海景観ゾーン"], "rgba(60,120,216,0.3)",
        "rgb(255,255,255)"
      ],
      outlineColor: [
        "case",
        ["in", "景観形成重点地区", ["get", "区域名"]], "rgb(249,156,112)",
        ["==", ["get", "区域名"], "海・島しょ景観ゾーン"], "rgb(110,222,240)",
        ["==", ["get", "区域名"], "市街地景観ゾーン（住居系）"], "rgb(169,244,154)",
        ["==", ["get", "区域名"], "市街地景観ゾーン（商工系）"], "rgb(196,165,248)",
        ["==", ["get", "区域名"], "田園居住、山地・丘陵地景観ゾーン"], "rgb(242,247,121)",
        ["==", ["get", "区域名"], "瀬戸内海景観ゾーン"], "rgb(60,120,216)",
        "rgb(255,255,255)"
      ]
    }
  ],
  "景観条例・屋外広告物条例/屋外広告物規制区域": [
    {
      id: "第1種許可地域",
      opacity: 0.5,
      lineWidth: 2,
      fillColor: [
        "match",
        ["get", "許可地域"],
        "第１種許可地域", "rgb(206,206,202)",
        "第１種禁止地域", "rgb(241,196,197)",
        "第２種許可地域", "rgb(254,254,191)",
        "第２種禁止地域", "rgb(255,195,198)",
        "第３種許可地域", "rgb(183,253,195)",
        "第４種許可地域", "rgb(255,225,194)",
        "第５種許可地域", "rgb(255,196,255)",
        "rgb(255,255,255)"
      ],
      outlineColor: [
        "match",
        ["get", "許可地域"],
        "第１種許可地域", "rgb(206,206,202)",
        "第１種禁止地域", "rgb(241,196,197)",
        "第２種許可地域", "rgb(254,254,191)",
        "第２種禁止地域", "rgb(255,195,198)",
        "第３種許可地域", "rgb(183,253,195)",
        "第４種許可地域", "rgb(255,225,194)",
        "第５種許可地域", "rgb(255,196,255)",
        "rgb(255,255,255)"
      ]
    }
  ],
  "コミュニティ協議会エリア": [
    {
      id: "コミュニティ協議会エリア",
      outlineColor: 'rgb(74,142,61)',
      opacity: 0.3
    }
  ],
  "地番現況図": [
    {
      id: "地番現況図",
      fillColor: "rgba(255, 204, 102, 0.3)",
      outlineColor: "rgb(153, 102, 0)",
      lineColor: "rgb(153, 102, 0)",
      lineWidth: 0.5,
      opacity: 0.3,
      labelField: "title",
      labelMinZoom: 16
    }
  ],
  "届出盛土":[
    {
      id: "届出盛土",
      outlineColor: [
        "case",
        ["has", "_viewer_stroke"],
        ["get", "_viewer_stroke"],
        "rgba(252, 227, 35, 0.6)"
      ],
      pointColor: [
        "case",
        ["has", "_viewer_marker-color"],
        ["get", "_viewer_marker-color"],
        "rgba(252, 227, 35, 0.6)"
      ],
      fillColor: [
        "case",
        ["has", "_viewer_fill"],
        ["get", "_viewer_fill"],
        "rgba(252, 227, 35, 0.6)"
      ]
    }
  ],
  "許可盛土":[
    {
      id: "許可盛土",
      outlineColor: [
        "case",
        ["has", "_viewer_stroke"],
        ["get", "_viewer_stroke"],
        "rgba(221, 51, 51, 1)"
      ],
      fillColor: [
        "case",
        ["has", "_viewer_fill"],
        ["get", "_viewer_fill"],
        "rgba(221, 51, 51, 0.6)"
      ]
    }
  ],
  "検査済盛土":[
    {
      // 山地さんからの指摘(8/24)「検査済盛土の色が見にくい」への対応。
      // 従来は地物側の _viewer_fill/_viewer_stroke（青）を優先していたが、
      // 区域レイヤー（宅地造成等工事規制区域・特定盛土等規制区域、いずれも半透明のパステル色）
      // と重なると視認しづらいため、カテゴリ共通の固定色（オレンジ系）に切り替える。
      // タイル側の _viewer_fill 値を再配信しなくても色を変更できるよう、あえて
      // has("_viewer_fill") 分岐を使わず固定値にしている（一旦の仮決め、要調整）。
      id: "検査済盛土",
      outlineColor: "rgb(230, 81, 0)",
      fillColor: "rgba(255, 140, 0, 0.55)"
    }
  ]
};

export const getCustomStyle: (layerDefinition: CatalogDataItem) => CustomStyle[] | undefined = (def) => {
  return AREA_STYLES[def.class || def.id];
};

export type LayerSpecification = (
  maplibregl.FillLayerSpecification |
  maplibregl.LineLayerSpecification |
  maplibregl.SymbolLayerSpecification |
  maplibregl.CircleLayerSpecification
)

export type LayerTemplate = (LayerSpecification & {
  source?: string | maplibregl.SourceSpecification | undefined;
});

export const customStyleToPolygonTemplate: (customStyle: CustomStyle, defaultColor: string) => LayerTemplate[] = (style, color) => {
  const fillPaint = style.pattern ? { 'fill-pattern': style.pattern } : { 'fill-color': style.fillColor || color };
  const out: LayerTemplate[] = [
    {
      "id": `${style.id}`,
      source: "takamatsu",
      "source-layer": "main",
      type: "fill",
      filter: style.filter,
      paint: {
        "fill-opacity": style.opacity ?? 0.8,
        ...fillPaint,
      },
    },
    {
      "id": `${style.id}/outline`,
      source: "takamatsu",
      "source-layer": "main",
      type: "line",
      filter: style.filter,
      paint: {
        "line-color": style.outlineColor || color,
        "line-width": style.lineWidth || lineWidth_thin,
        "line-opacity": style.lineOpacity ?? 1,
      },
    }
  ];
  if (style.labelField) {
    // ラベルはポリゴン代表点(Point)にのみ乗せる。ポリゴン本体に乗せると、タイル境界を
    // またぐポリゴンが各タイルにクリップされる際にラベルがタイルごとに描画され「同じ地番が
    // 複数表示」になる(地番現況図 #20)。タイル側(build.sh)で各地番の代表点を生成済みのため、
    // geometry-type=Point に限定することで 1地番=1ラベル となる。
    const labelFilter: any = style.filter
      ? ["all", style.filter, ["==", ["geometry-type"], "Point"]]
      : ["==", ["geometry-type"], "Point"];
    out.push({
      "id": `${style.id}/label`,
      source: "takamatsu",
      "source-layer": "main",
      type: "symbol",
      filter: labelFilter,
      minzoom: style.labelMinZoom ?? 16,
      layout: {
        'text-field': ["get", style.labelField],
        'text-size': style.labelTextSize ?? 12,
        'text-anchor': 'center',
        'text-font': ["Noto Sans Regular"],
      },
      paint: {
        'text-color': '#333333',
        'text-halo-color': '#ffffff',
        'text-halo-width': 1,
      },
    });
  }
  return out;
}

export const customStyleToLineStringTemplate: (customStyle: CustomStyle, defaultColor: string) => LayerTemplate[] = (style, color) => [
  {
    "id": `${style.id}`,
    source: "takamatsu",
    "source-layer": "main",
    type: "line",
    filter: style.filter,
    paint: {
      "line-color": style.lineColor || color,
      "line-width": style.lineWidth || lineWidth_bold,
    },
  },
];

export const customStyleToPointTemplate: (customStyle: CustomStyle, defaultColor: string) => LayerTemplate[] = (style, color) => {
  // labelField を持つスタイルは「ポリゴンのラベルを代表点(Point)に乗せる」用途。
  // その代表点は描画対象にしない（ラベルは Polygon テンプレートの label レイヤが担当）。
  // 描画すると点がドット表示され、低ズームで間引かれて見え方が安定しない（#20）。
  if (style.labelField) {
    return [];
  }
  let out: LayerTemplate[] = [];
  if (style.pointLabel) {
    out.push({
      "id": `${style.id}/label`,
      source: "takamatsu",
      "source-layer": "main",
      type: "symbol",
      filter: style.filter,
      layout: {
        'text-field': style.pointLabel,
        'text-size': 12,
        'text-offset': [0, -0.7],
        'text-anchor': 'top',
        'text-font': ["Noto Sans Regular"],
      },
      paint: {
        'text-color': 'black',
        'text-halo-color': 'white',
        'text-halo-width': 1,
      },
    });
  } else {
    out.push({
      "id": `${style.id}`,
      source: "takamatsu",
      "source-layer": "main",
      type: "circle",
      filter: style.filter,
      paint: {
        'circle-radius': 7,
        'circle-color': style.pointColor || color,
        'circle-opacity': .8,
        'circle-stroke-width': 1,
        'circle-stroke-color': 'gray',
        'circle-stroke-opacity': 1,
      }
    });
  }
  return out;
};

export const DEFAULT_POLYGON_STYLE: (color: string) => LayerTemplate[] = (color) => [
  {
    id: "",
    source: "takamatsu",
    "source-layer": "main",
    type: "fill",
    paint: {
      "fill-color": color,
      "fill-opacity": 0.7,
    },
  },
  {
    id: "/outline",
    source: "takamatsu",
    "source-layer": "main",
    type: "line",
    paint: {
      "line-color": color,
      "line-width": lineWidth_thin,
    },
  },
];

export const DEFAULT_LINESTRING_STYLE: (color: string) => LayerTemplate[] = (color) => [{
  id: "",
  source: "takamatsu",
  "source-layer": "main",
  type: "line",
  paint: {
    "line-color": color,
    "line-width": lineWidth_bold,
  },
}];

export const DEFAULT_POINT_STYLE: (color: string) => LayerTemplate[] = (color) => [{
  id: "",
  source: "takamatsu",
  "source-layer": "main",
  type: "circle",
  paint: {
    'circle-radius': 7,
    'circle-color': color,
    'circle-opacity': .8,
    'circle-stroke-width': 1,
    'circle-stroke-color': 'gray',
    'circle-stroke-opacity': 1,
  }
}];
