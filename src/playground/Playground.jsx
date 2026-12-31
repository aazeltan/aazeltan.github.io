import { Component } from 'react';
import RoomHints from './scenes/RoomHints.jsx';
import Avatar from './scenes/Avatar.jsx';
import Bookshelf from './scenes/Bookshelf.jsx';
import RecordPlayer from './scenes/RecordPlayer.jsx';
import TvScene from './scenes/TvScene.jsx';
import Kitchen from './scenes/Kitchen.jsx';
import DiningTable from './scenes/DiningTable.jsx';
import CoffeeBar from './scenes/CoffeeBar.jsx';
import './playground.css';

export default class Playground extends Component {
  constructor(p) {
    super(p);
    const S = 4;
    this.S = S;
    const R = (x, y, w, h, c) => ({ l: x * S, t: y * S, w: w * S, h: h * S, c });
    this.R = R;
    const WALL = '#4A4038',
      WAL2 = '#3A322C',
      SH = 'rgba(60,40,30,.16)';
    const ROSE = '#C9785B',
      ROSE2 = '#B0664B',
      ROSE3 = '#E6C3A8',
      BUT = '#E3C27A',
      BUT2 = '#CDA95E',
      SAGE = '#7A4A2A',
      SAGE2 = '#5E3820',
      LIL = '#9FB2C4',
      LIL2 = '#8699AD',
      CRM = '#FFF6EA',
      INK = '#4A4038';
    const oval = (cx, cy, rx, ry, c, out) => {
      for (let y = Math.ceil(cy - ry); y < cy + ry; y++) {
        const d = (y + 0.5 - cy) / ry;
        if (Math.abs(d) >= 1) continue;
        const hw = Math.round(rx * Math.sqrt(1 - d * d));
        out.push([cx - hw, y, hw * 2, 1, c]);
      }
      return out;
    };

    // ---- room shell
    const bg = [];
    bg.push(R(14, 2, 292, 6, WALL), R(14, 2, 6, 186, WALL), R(300, 2, 6, 186, WALL), R(14, 182, 292, 6, WALL));
    bg.push(R(19, 7, 1, 176, WAL2), R(300, 7, 1, 176, WAL2), R(20, 181, 280, 1, WAL2));
    bg.push(R(20, 8, 280, 30, '#F2EADB'));
    bg.push(R(20, 8, 280, 3, 'rgba(120,100,80,.06)'), R(20, 34, 280, 4, 'rgba(120,100,80,.05)'));
    bg.push(R(20, 38, 280, 7, '#A8693F'), R(20, 38, 280, 1, '#C08050'), R(20, 45, 280, 1, '#6E4024'));
    for (let x = 22; x < 300; x += 3) bg.push(R(x, 39, 1, 6, '#93592F'));
    for (let y = 46, r = 0; y < 182; y += 6, r++) {
      const tones = ['#D6AB7A', '#D0A272', '#DBB283', '#CC9E6E', '#D8AE7D'];
      let px = 20,
        seg = 0;
      for (let x = 20 + (r % 3) * 13 + 9; px < 300; x += 38) {
        const e = Math.min(300, x);
        bg.push(R(px, y, e - px, 5, tones[(r * 7 + seg * 3) % 5]));
        if (e < 300) bg.push(R(e, y, 1, 5, '#B98B5C'));
        px = e + 1;
        seg++;
      }
      bg.push(R(20, y + 5, 280, 1, '#B98B5C'));
      if (r % 3 === 1) bg.push(R(40 + ((r * 29) % 220), y + 1, 16, 1, '#E3BC8F'));
    }
    bg.push(
      R(20, 46, 280, 2, 'rgba(60,40,30,.10)'),
      R(20, 46, 3, 136, 'rgba(60,40,30,.07)'),
      R(297, 46, 3, 136, 'rgba(60,40,30,.07)'),
    );
    // arched window with clouds, butter curtains
    bg.push(
      R(79, 17, 30, 20, CRM),
      R(81, 13, 26, 4, CRM),
      R(84, 11, 20, 2, CRM),
      R(81, 19, 26, 16, '#BCDCEB'),
      R(83, 15, 22, 4, '#BCDCEB'),
      R(86, 13, 16, 2, '#BCDCEB'),
      R(81, 29, 26, 6, '#CFE6EF'),
    );
    bg.push(
      R(85, 20, 8, 2, '#FFFFFF'),
      R(84, 22, 11, 2, '#FFFFFF'),
      R(98, 26, 5, 1, '#FFFFFF'),
      R(97, 27, 8, 1, '#FFFFFF'),
      R(93, 13, 2, 22, CRM),
      R(81, 24, 26, 1, CRM),
      R(78, 35, 32, 2, '#F2E6D6'),
    );
    // view: Golden Gate Bridge over the bay
    bg.push(
      R(81, 28, 9, 3, '#7E9A7A'),
      R(82, 27, 5, 1, '#7E9A7A'),
      R(100, 29, 7, 2, '#8FA889'),
      R(102, 28, 4, 1, '#8FA889'),
      R(81, 31, 26, 4, '#7FA6BF'),
      R(84, 32, 6, 1, '#A3C2D4'),
      R(97, 33, 7, 1, '#A3C2D4'),
    );
    const GG = '#C0502F',
      GG2 = '#A8452A';
    bg.push(R(81, 29, 26, 1, GG2));
    for (const tx of [86, 101])
      bg.push(R(tx, 16, 1, 15, GG), R(tx + 1, 16, 1, 15, GG2), R(tx, 19, 2, 1, '#8E3A22'), R(tx, 23, 2, 1, '#8E3A22'));
    const cable = (x0, x1, f) => {
      let py = f(x0);
      for (let x = x0; x <= x1; x++) {
        const y = Math.round(f(x));
        const a = Math.min(py, y),
          b = Math.max(py, y);
        bg.push(R(x, a, 1, Math.max(1, b - a), GG));
        py = y;
      }
    };
    cable(87, 100, (x) => {
      const t = (x - 93.5) / 6.5;
      return 17 + 9 * (1 - t * t);
    });
    cable(81, 85, (x) => 17 + (86 - x) * 2.2);
    cable(103, 106, (x) => 17 + (x - 102) * 2.6);
    bg.push(R(93, 13, 2, 22, CRM), R(81, 24, 26, 1, CRM));
    bg.push(
      R(72, 9, 44, 2, '#7A4A2A'),
      R(73, 11, 6, 28, '#E6D9C2'),
      R(73, 11, 1, 28, '#D3C3A6'),
      R(77, 11, 1, 28, '#F1E8D8'),
      R(109, 11, 6, 28, '#E6D9C2'),
      R(114, 11, 1, 28, '#D3C3A6'),
      R(110, 11, 1, 28, '#F1E8D8'),
      R(73, 26, 6, 1, '#3A2416'),
      R(109, 26, 6, 1, '#3A2416'),
    );
    for (let k = 0; k < 12; k++)
      bg.push(R(81 + k * 3, 46 + k * 5, 26, 5, 'rgba(255,240,214,' + (0.16 - k * 0.01).toFixed(3) + ')'));
    // rainbow print + star print
    bg.push(R(186, 16, 20, 17, '#7A4A2A'), R(187, 17, 18, 15, CRM));
    bg.push(
      R(189, 19, 14, 11, '#EADFC8'),
      R(191, 20, 6, 6, '#D9A033'),
      R(192, 19, 4, 1, '#D9A033'),
      R(192, 26, 4, 1, '#D9A033'),
      R(196, 24, 7, 6, '#2F6B6E'),
      R(189, 27, 7, 3, '#C8582B'),
      R(199, 20, 2, 4, '#2E2B28'),
    );
    bg.push(R(186, 33, 20, 1, 'rgba(60,40,30,.10)'));
    bg.push(
      R(142, 180, 36, 8, '#3A2416'),
      R(143, 180, 34, 1, '#5E3820'),
      R(146, 182, 28, 6, '#F2D7A6'),
      R(146, 182, 28, 2, '#FFE9C2'),
      R(146, 186, 28, 2, '#E3BE84'),
      R(147, 183, 1, 5, '#C8A06A'),
      R(172, 183, 1, 5, '#C8A06A'),
    );
    // round rug
    const rug = [];
    rug.push(
      [94, 60, 108, 58, '#5A5148'],
      [95, 61, 106, 56, '#E6DBC4'],
      [99, 65, 98, 48, '#D6C9AE'],
      [100, 66, 96, 46, '#E6DBC4'],
    );
    rug.forEach((a) => bg.push(R(...a)));
    bg.push(
      R(23, 55, 47, 3, SH),
      R(113, 56, 68, 3, SH),
      R(210, 56, 88, 3, SH),
      R(50, 79, 3, 59, 'rgba(60,40,30,.10)'),
      R(22, 137, 30, 3, SH),
    );
    this.bg = bg;

    const make = (ox, oy, list) => list.map(([x, y, w, h, c]) => R(x - ox, y - oy, w, h, c));

    // bookshelf: arched sage cabinet
    const books = [
      [26, 9, 40, 43, '#3B2A20'],
      [25, 8, 42, 2, '#5E4130'],
      [25, 8, 42, 1, '#8A6446'],
      [27, 10, 38, 41, '#6B4A33'],
      [27, 10, 1, 41, '#7A563C'],
      [29, 13, 34, 34, '#3F2C20'],
      [27, 47, 38, 4, '#5E4130'],
      [27, 47, 38, 1, '#7A563C'],
      [28, 51, 3, 1, '#2A1F18'],
      [61, 51, 3, 1, '#2A1F18'],
      [30, 4, 7, 4, '#E6D9C2'],
      [31, 5, 5, 3, '#D3C3A6'],
      [32, 1, 1, 3, '#5E6B4A'],
      [33, 0, 2, 2, '#6E9068'],
      [35, 2, 2, 2, '#7A8360'],
      [31, 2, 2, 2, '#7A8360'],
      [52, 5, 10, 3, '#5E4130'],
      [52, 5, 10, 1, '#7A563C'],
      [55, 4, 4, 1, '#C9A46A'],
    ];
    const bpal = [
      '#8A4F3E',
      '#C9A46A',
      '#5B6E86',
      '#7E9A7A',
      '#E6D9C2',
      '#5E3820',
      '#3A4660',
      '#B0664B',
      '#6E553E',
      '#D2C2A4',
    ];
    [13, 24, 35].forEach((top, row) => {
      let x = 30,
        i = 0;
      while (x < 61) {
        const w = 2 + ((i + row) % 3 === 0 ? 1 : 0),
          h = 7 + ((i * 5 + row * 2) % 3);
        if (row === 0 && x > 52) {
          books.push([54, top + 6, 7, 3, '#8A6446'], [55, top + 4, 5, 2, '#5B6E86'], [54, top + 2, 7, 2, '#C9A46A']);
          break;
        }
        if (row === 2 && i === 4) {
          books.push([x, top + 7, 9, 2, '#8A4F3E'], [x + 1, top + 5, 8, 2, '#5B6E86'], [x, top + 3, 9, 2, '#C9A46A']);
          x += 11;
          i++;
          continue;
        }
        books.push(
          [x, top + 9 - h, w, h, bpal[(i * 4 + row * 2) % bpal.length]],
          [x, top + 10 - h, w, 1, 'rgba(255,255,255,.12)'],
        );
        x += w + (i % 5 === 4 ? 1 : 0);
        i++;
      }
      books.push([29, top + 9, 34, 2, '#7A563C'], [29, top + 9, 34, 1, '#8A6446']);
    });

    // tv on a butter-yellow console
    const tv = [
      [125, 14, 48, 26, '#3A3340'],
      [124, 15, 50, 24, '#3A3340'],
      [126, 16, 46, 22, '#2C3446'],
      [126, 16, 46, 10, '#34405A'],
      [128, 18, 14, 1, 'rgba(255,255,255,.16)'],
      [128, 20, 7, 1, 'rgba(255,255,255,.10)'],
      [147, 40, 4, 2, '#3A3340'],
      [118, 42, 58, 3, '#94603A'],
      [118, 42, 58, 1, '#A87048'],
      [119, 45, 56, 8, '#7A4A2A'],
      [137, 45, 1, 8, '#5E3820'],
      [156, 45, 1, 8, '#5E3820'],
      [128, 48, 3, 1, '#3A2416'],
      [146, 48, 3, 1, '#3A2416'],
      [165, 48, 3, 1, '#3A2416'],
      [120, 53, 3, 1, '#7A4A2A'],
      [171, 53, 3, 1, '#7A4A2A'],
      [120, 37, 4, 5, CRM],
      [121, 36, 2, 1, CRM],
      [121, 32, 1, 4, '#7A9A72'],
      [120, 31, 2, 2, ROSE],
      [123, 33, 2, 2, BUT],
      [122, 30, 1, 2, ROSE2],
      [164, 39, 9, 1, '#5B6E86'],
      [164, 40, 9, 2, '#8A4F3E'],
      [165, 38, 7, 1, '#C9A46A'],
      [168, 35, 3, 3, '#3A322C'],
      [169, 34, 1, 1, '#7A9A72'],
    ];

    // kitchen: sage cabinets, checker splash, retro butter fridge
    const STL = '#9AA0A4';
    const k = [
      [222, 11, 52, 1, '#4A2C18'],
      [222, 12, 52, 11, SAGE],
      [222, 22, 52, 1, SAGE2],
      [235, 12, 1, 11, SAGE2],
      [248, 12, 1, 11, SAGE2],
      [261, 12, 1, 11, SAGE2],
      [233, 17, 1, 2, STL],
      [237, 17, 1, 2, STL],
      [259, 17, 1, 2, STL],
      [263, 17, 1, 2, STL],
      [222, 23, 52, 11, '#F1EEE8'],
    ];
    for (let y = 25, r = 0; y < 34; y += 2, r++) {
      k.push([222, y, 52, 1, '#DEDAD2']);
      for (let x = 224 + (r % 2) * 2; x < 274; x += 4) k.push([x, y - 2, 1, 2, '#E6E2DA']);
    }
    k.push(
      [250, 23, 14, 3, '#B9BEC2'],
      [251, 26, 12, 1, STL],
      [222, 34, 52, 4, '#E4E0D8'],
      [222, 34, 52, 1, '#F0EDE7'],
      [222, 38, 52, 1, '#C9C4BA'],
      [227, 34, 12, 4, '#B9BEC2'],
      [228, 35, 10, 2, STL],
      [232, 31, 1, 3, STL],
      [232, 31, 3, 1, STL],
      [250, 34, 14, 4, '#2A2624'],
      [252, 35, 3, 1, '#5A5550'],
      [259, 35, 3, 1, '#5A5550'],
      [252, 37, 3, 1, '#5A5550'],
      [259, 37, 3, 1, '#5A5550'],
      [241, 31, 5, 3, '#B9BEC2'],
      [242, 30, 3, 1, STL],
      [246, 32, 1, 1, STL],
      [266, 33, 6, 1, '#B08A5E'],
      [270, 30, 3, 4, '#6E553E'],
      [270, 29, 1, 1, '#2A2624'],
      [272, 29, 1, 1, '#2A2624'],
      [222, 39, 52, 13, SAGE],
      [222, 39, 52, 1, '#94603A'],
      [235, 39, 1, 13, SAGE2],
      [248, 39, 1, 13, SAGE2],
      [261, 39, 1, 13, SAGE2],
      [233, 42, 1, 3, STL],
      [237, 42, 1, 3, STL],
      [259, 42, 1, 3, STL],
      [263, 42, 1, 3, STL],
      [250, 40, 10, 5, '#3A3F43'],
      [250, 40, 10, 1, STL],
      [222, 52, 52, 1, '#4A2C18'],
      [275, 7, 23, 46, '#5F6569'],
      [276, 8, 21, 44, '#C5CACD'],
      [276, 8, 21, 1, '#E6E9EB'],
      [277, 9, 3, 42, '#D8DCDE'],
      [288, 9, 3, 42, '#D8DCDE'],
      [295, 9, 2, 43, '#AEB4B8'],
      [286, 8, 1, 44, '#7E858A'],
      [284, 15, 1, 20, '#8E959A'],
      [284, 15, 1, 1, '#EEF0F1'],
      [288, 15, 1, 20, '#8E959A'],
      [288, 15, 1, 1, '#EEF0F1'],
      [278, 19, 5, 9, '#4A4F53'],
      [279, 20, 3, 5, '#2A2E31'],
      [279, 26, 3, 1, STL],
      [276, 51, 21, 1, '#4A4F53'],
      [291, 30, 3, 4, '#F1EEE8'],
      [292, 29, 1, 1, '#3A322C'],
    );

    // record cabinet (lilac) against the left wall
    const rec = [
      [20, 90, 22, 44, '#8A6446'],
      [20, 90, 22, 1, '#9A7452'],
      [42, 90, 2, 46, '#5E4130'],
      [20, 134, 24, 3, '#6B4A33'],
      [20, 137, 24, 1, '#3B2A20'],
      [23, 94, 16, 16, CRM],
      [23, 94, 16, 1, '#FFFFFF'],
      [25, 97, 12, 10, '#2A2430'],
      [26, 96, 10, 12, '#2A2430'],
      [27, 98, 8, 8, '#3A3340'],
      [28, 99, 6, 6, '#2A2430'],
      [30, 101, 2, 2, ROSE],
      [36, 95, 2, 2, '#B9B9B9'],
      [37, 97, 1, 8, '#C9C9C9'],
      [35, 105, 2, 1, '#C9C9C9'],
      [24, 113, 6, 6, '#7A4A2A'],
      [25, 114, 4, 4, '#5A4A3E'],
      [26, 115, 2, 2, '#3A322C'],
      [32, 113, 6, 6, '#7A4A2A'],
      [33, 114, 4, 4, '#5A4A3E'],
      [34, 115, 2, 2, '#3A322C'],
      [23, 121, 16, 11, '#E3C29B'],
      [24, 122, 14, 9, '#C99F72'],
    ];
    ['#8A4F3E', '#E6D9C2', '#5B6E86', '#C9A46A', '#7E9A7A', '#2A2624', '#3A4660', '#B0664B', '#5E3820'].forEach(
      (c, i) => rec.push([24, 122 + i, 14, 1, c]),
    );

    // ---- props
    const prop = (ox, oy, w, h, z, list) => ({
      l: ox * S,
      t: oy * S,
      w: w * S,
      h: h * S,
      z,
      rects: make(ox, oy, list),
    });
    const TL = '#2F6B6E',
      TL2 = '#255659',
      TL3 = '#3F8285';
    const sofa = [
      [115, 99, 64, 3, SH],
      [115, 81, 6, 18, TL2],
      [114, 82, 8, 16, TL2],
      [115, 81, 6, 2, TL3],
      [173, 81, 6, 18, TL2],
      [172, 82, 8, 16, TL2],
      [173, 81, 6, 2, TL3],
      [121, 80, 52, 10, TL],
      [121, 80, 52, 1, TL3],
      [138, 80, 1, 10, TL2],
      [156, 80, 1, 10, TL2],
      [125, 84, 8, 6, '#C8582B'],
      [124, 85, 10, 4, '#C8582B'],
      [125, 84, 8, 1, '#D9703F'],
      [161, 84, 8, 6, '#D9A033'],
      [160, 85, 10, 4, '#D9A033'],
      [161, 84, 8, 1, '#E6B653'],
      [121, 90, 52, 9, TL2],
      [121, 90, 52, 1, '#3A7A7D'],
      [116, 98, 2, 2, '#3A2416'],
      [176, 98, 2, 2, '#3A2416'],
    ];
    const table = oval(148, 66, 12, 5, 'rgba(60,40,30,.12)', []).map((a) => [a[0], a[1] + 3, a[2], a[3], a[4]]);
    oval(148, 66, 12, 5, '#6B4A33', table);
    oval(148, 65, 12, 5, '#5E3820', table);
    table.push([140, 62, 16, 1, '#B98F64']);
    table.push(
      [145, 61, 3, 4, '#E6D9C2'],
      [146, 58, 1, 3, '#6E9068'],
      [145, 57, 2, 2, '#7A8360'],
      [152, 63, 3, 3, '#F1EEE8'],
      [155, 64, 1, 1, '#F1EEE8'],
      [139, 64, 5, 3, '#3A4660'],
      [139, 64, 5, 1, '#5B6E86'],
    );
    const cat = [
      [178, 108, 10, 2, SH],
      [179, 103, 9, 5, '#E9A866'],
      [178, 104, 11, 3, '#E9A866'],
      [181, 104, 5, 1, '#D58B4B'],
      [180, 106, 7, 1, '#D58B4B'],
      [186, 107, 3, 1, '#D58B4B'],
      [179, 104, 3, 2, '#E09A5C'],
      [187, 106, 3, 2, '#E9A866'],
    ];
    const nook = [
      [36, 166, 24, 3, SH],
      [38, 151, 20, 15, '#8A5A3C'],
      [37, 152, 22, 13, '#8A5A3C'],
      [38, 151, 20, 2, '#A06C4A'],
      [37, 152, 4, 14, '#74492F'],
      [55, 152, 4, 14, '#74492F'],
      [42, 153, 12, 7, '#9A664A'],
      [42, 160, 12, 6, '#74492F'],
      [45, 155, 6, 4, '#E6D9C2'],
      [62, 144, 10, 2, '#F4EBD2'],
      [61, 146, 12, 2, '#F4EBD2'],
      [60, 148, 14, 2, '#E6D9BC'],
      [66, 150, 2, 15, '#3A322C'],
      [63, 165, 8, 2, '#3A322C'],
      [61, 149, 12, 3, 'rgba(255,226,160,.25)'],
    ];
    const desk = [
      [270, 132, 30, 3, SH],
      [272, 104, 26, 18, '#7A4A2A'],
      [272, 104, 26, 1, '#94603A'],
      [272, 122, 26, 3, '#5E3820'],
      [273, 125, 2, 7, '#5E3820'],
      [295, 125, 2, 7, '#5E3820'],
      [277, 107, 11, 7, '#A7ABAF'],
      [278, 108, 9, 5, '#3A3340'],
      [279, 109, 4, 1, 'rgba(255,255,255,.2)'],
      [277, 114, 11, 2, '#C2C5C8'],
      [290, 108, 4, 4, '#B9D3F2'],
      [290, 105, 1, 3, '#7A9A72'],
      [292, 105, 1, 3, '#7A9A72'],
      [289, 104, 2, 2, ROSE],
      [292, 103, 2, 2, BUT],
      [291, 106, 2, 2, ROSE2],
      [292, 116, 4, 3, '#FFF3C4'],
      [276, 126, 14, 8, '#2F6B6E'],
      [277, 125, 12, 10, '#2F6B6E'],
      [276, 126, 14, 2, '#3F8285'],
      [278, 135, 2, 2, '#3A2416'],
      [286, 135, 2, 2, '#3A2416'],
    ];
    const plant = (x, y, pot) => [
      [x, y + 16, 12, 2, SH],
      [x + 2, y + 10, 8, 7, pot],
      [x + 2, y + 10, 8, 1, 'rgba(255,255,255,.3)'],
      [x + 3, y + 16, 6, 1, 'rgba(0,0,0,.08)'],
      [x + 4, y, 2, 10, '#6E9068'],
      [x + 1, y + 3, 4, 3, '#88A97F'],
      [x + 6, y + 1, 4, 4, '#7A9A72'],
      [x, y + 6, 4, 3, '#7A9A72'],
      [x + 7, y + 5, 5, 3, '#88A97F'],
      [x + 3, y - 2, 3, 3, '#A6C49B'],
      [x + 8, y - 1, 2, 2, '#A6C49B'],
    ];
    // extra furniture so the room feels lived in
    // round dining table (list units, scaled about its centre 234,92) with the four favourite dishes, and four teal shell chairs
    const dtable = oval(234, 97, 15, 6, SH, []);
    dtable.push([232, 95, 4, 6, '#3A2416']);
    oval(234, 101, 5, 1.5, '#3A2416', dtable);
    oval(234, 93, 14, 8, '#5E3820', dtable);
    oval(234, 92, 14, 8, '#A87048', dtable);
    oval(234, 92.4, 12.6, 6.8, '#9A643C', dtable);
    // curry chicken noodles: white bowl with a blue rim, orange curry, yellow noodles, chicken, tau pok
    oval(228, 89, 3.4, 2.2, '#3E6BA8', dtable);
    oval(228, 89, 3, 1.9, '#F4F1EA', dtable);
    oval(228, 89, 2.3, 1.4, '#E08A2C', dtable);
    dtable.push(
      [226, 88, 3, 1, '#F7D774'],
      [228, 89, 2, 1, '#F7D774'],
      [227, 90, 2, 1, '#F2CB5A'],
      [229, 88, 1, 1, '#F2E2C4'],
      [226, 89, 1, 1, '#B86A1E'],
      [230, 89, 1, 1, '#F2E2C4'],
    );
    // soondubu: black clay pot on a wooden trivet, red stew, egg yolk, tofu, scallion
    oval(240, 89.4, 3.6, 2.3, '#8A5634', dtable);
    oval(240, 89, 3, 1.9, '#241F1C', dtable);
    oval(240, 89, 2.2, 1.4, '#C8301E', dtable);
    dtable.push(
      [240, 89, 1, 1, '#F5A90F'],
      [239, 89, 1, 1, '#FFFFFF'],
      [241, 88, 1, 1, '#FFFFFF'],
      [238, 88, 1, 1, '#F4EEE2'],
      [241, 90, 1, 1, '#F4EEE2'],
      [242, 89, 1, 1, '#5E9A3E'],
      [239, 88, 1, 1, '#5E9A3E'],
      [240, 85, 1, 2, 'rgba(255,255,255,.6)'],
      [241, 84, 1, 1, 'rgba(255,255,255,.45)'],
    );
    // moules marinières: dark pot packed with open black shells, frites on the side
    oval(228, 95, 3.4, 2.2, '#1E1B19', dtable);
    oval(228, 95, 2.6, 1.6, '#E9DDC2', dtable);
    dtable.push(
      [226, 94, 2, 1, '#2A2A3A'],
      [228, 95, 2, 1, '#2A2A3A'],
      [227, 96, 2, 1, '#2A2A3A'],
      [229, 94, 1, 1, '#2A2A3A'],
      [227, 94, 1, 1, '#DE7A34'],
      [229, 95, 1, 1, '#DE7A34'],
      [226, 95, 1, 1, '#DE7A34'],
      [228, 96, 1, 1, '#5E9A3E'],
      [224, 94, 1, 1, '#2A2624'],
      [231, 95, 1, 1, '#2A2624'],
      [224, 97, 3, 2, '#FBF8F1'],
      [224, 96, 1, 1, '#F2C35E'],
      [226, 96, 1, 1, '#E0A23A'],
      [225, 97, 1, 1, '#F2C35E'],
    );
    // street tacos: three open corn tortillas with carne asada, onion and cilantro; lime
    oval(240, 95, 3.6, 2.2, '#F4F1EA', dtable);
    dtable.push(
      [238, 94, 2, 2, '#EBD08A'],
      [241, 94, 2, 2, '#EBD08A'],
      [239, 96, 2, 1, '#EBD08A'],
      [238, 94, 1, 1, '#7A3F22'],
      [242, 94, 1, 1, '#7A3F22'],
      [239, 95, 1, 1, '#5E9A3E'],
      [241, 95, 1, 1, '#FAF7EE'],
      [240, 96, 1, 1, '#7A3F22'],
      [243, 96, 1, 1, '#8DBB45'],
    );
    const chN = [
      [230, 77, 8, 5, TL],
      [230, 77, 8, 1, TL3],
      [230, 81, 8, 1, TL2],
      [230, 82, 8, 2, TL2],
    ];
    const chS = [
      [229, 106, 10, 2, SH],
      [230, 101, 8, 2, TL2],
      [230, 100, 8, 5, TL],
      [230, 100, 8, 1, TL3],
      [230, 104, 8, 1, TL2],
      [231, 105, 1, 3, '#3A2416'],
      [236, 105, 1, 3, '#3A2416'],
    ];
    const chW = [
      [214, 98, 8, 2, SH],
      [215, 93, 6, 2, TL],
      [215, 95, 6, 1, TL2],
      [214, 87, 2, 7, TL],
      [214, 87, 2, 1, TL3],
      [215, 96, 1, 3, '#3A2416'],
      [220, 96, 1, 3, '#3A2416'],
    ];
    const chE = [
      [246, 98, 8, 2, SH],
      [247, 93, 6, 2, TL],
      [247, 95, 6, 1, TL2],
      [252, 87, 2, 7, TL],
      [252, 87, 2, 1, TL3],
      [247, 96, 1, 3, '#3A2416'],
      [252, 96, 1, 3, '#3A2416'],
    ];
    const side = [
      [180, 78, 14, 10, 'rgba(255,226,160,.16)'],
      [182, 92, 9, 2, SH],
      [183, 84, 7, 8, '#5E3820'],
      [183, 84, 7, 1, '#7A4A2A'],
      [184, 79, 5, 3, '#F4EBD2'],
      [183, 81, 7, 2, '#E6D9BC'],
      [186, 83, 1, 2, '#3A322C'],
    ];
    const basket = [
      [104, 95, 9, 2, SH],
      [104, 88, 9, 8, '#7A4A2A'],
      [104, 90, 9, 1, '#5E3820'],
      [104, 93, 9, 1, '#5E3820'],
      [105, 86, 7, 3, '#2F3A4F'],
      [106, 85, 5, 1, '#3A4660'],
      [107, 86, 1, 3, CRM],
      [109, 86, 1, 3, CRM],
    ];
    const tall = [
      [206, 54, 14, 2, SH],
      [209, 47, 8, 8, '#E6D9C2'],
      [209, 47, 8, 1, '#F4EBD2'],
      [209, 50, 8, 1, '#D3C3A6'],
      [212, 34, 2, 13, '#6E5A44'],
      [208, 32, 5, 4, '#6E9068'],
      [213, 30, 5, 4, '#88A97F'],
      [206, 37, 5, 4, '#88A97F'],
      [214, 36, 5, 4, '#6E9068'],
      [209, 41, 4, 3, SAGE2],
      [214, 41, 4, 3, '#88A97F'],
      [211, 28, 4, 3, '#A6C49B'],
    ];
    const lamp = [
      [20, 58, 16, 12, 'rgba(255,226,160,.16)'],
      [24, 77, 7, 2, SH],
      [24, 62, 7, 3, '#F4EBD2'],
      [23, 64, 9, 2, '#E6D9BC'],
      [27, 66, 1, 11, '#3A322C'],
      [25, 76, 5, 1, '#3A322C'],
    ];
    const guitar = [
      [261, 112, 9, 2, SH],
      [262, 104, 7, 7, '#7A4A2A'],
      [263, 103, 5, 9, '#7A4A2A'],
      [263, 103, 5, 1, '#94603A'],
      [264, 106, 3, 3, '#3A322C'],
      [265, 90, 1, 13, '#6E553E'],
      [264, 88, 3, 3, '#3A322C'],
      [262, 111, 1, 2, '#3A322C'],
      [268, 111, 1, 2, '#3A322C'],
    ];
    const entry = [
      [112, 178, 26, 2, SH],
      [112, 170, 26, 6, '#5E3820'],
      [112, 170, 26, 1, '#7A4A2A'],
      [112, 176, 26, 2, '#6E553E'],
      [127, 165, 7, 6, '#E6D9C2'],
      [127, 165, 7, 1, '#F1E8D8'],
      [129, 163, 3, 2, '#3A2416'],
      [115, 167, 8, 3, '#2F3A4F'],
      [115, 167, 8, 1, '#5B6E86'],
      [114, 178, 4, 2, CRM],
      [114, 178, 4, 1, '#FFFFFF'],
      [119, 178, 4, 2, CRM],
      [119, 178, 4, 1, '#FFFFFF'],
      [150, 174, 20, 7, '#6E553E'],
      [151, 175, 18, 5, '#3A2416'],
      [153, 177, 14, 1, '#6E553E'],
      [176, 176, 3, 3, '#2F3A4F'],
      [180, 177, 3, 3, '#2F3A4F'],
    ];
    const reading = oval(90, 160, 6, 4, '#A8461F', [[84, 163, 13, 2, SH]]);
    oval(90, 159, 5, 3, '#C8582B', reading);
    reading.push(
      [77, 162, 9, 1, SH],
      [78, 160, 7, 2, '#2F3A4F'],
      [78, 158, 7, 2, '#C9785B'],
      [79, 156, 6, 2, CRM],
      [80, 155, 3, 1, '#3A2416'],
    );
    const bean = oval(232, 147, 10, 3, SH, []);
    oval(232, 141, 10, 7, '#B9842A', bean);
    oval(231, 140, 8, 5, '#D9A033', bean);
    bean.push(
      [227, 137, 6, 1, '#E6B653'],
      [244, 144, 7, 2, '#2F3A4F'],
      [244, 142, 7, 2, CRM],
      [245, 141, 5, 1, '#3A2416'],
    );
    const plant2 = [
      [248, 170, 16, 2, SH],
      [250, 162, 12, 9, '#3A322C'],
      [250, 162, 12, 1, '#5A4A3E'],
      [255, 146, 2, 16, '#5E6B4A'],
      [249, 150, 6, 4, '#6E9068'],
      [256, 147, 6, 5, '#88A97F'],
      [248, 155, 6, 4, '#88A97F'],
      [257, 154, 6, 4, '#6E9068'],
      [252, 143, 5, 4, '#A6C49B'],
      [258, 158, 4, 3, '#7A9A72'],
    ];
    // scale a drawing about an anchor (ax, ay) by f and move that anchor to (nx, ny); edges are rounded so no seams appear
    const place = (list, ax, ay, f, nx, ny) => {
      const pts = list.map(([x, y, w, h, c, br, tx]) => ({
        br: br ? Math.round(br * f * S) : 0,
        tx: tx || '',
        x0: Math.round((nx + (x - ax) * f) * S),
        x1: Math.round((nx + (x + w - ax) * f) * S),
        y0: Math.round((ny + (y - ay) * f) * S),
        y1: Math.round((ny + (y + h - ay) * f) * S),
        c,
      }));
      const l = Math.min(...pts.map((q) => q.x0)),
        t = Math.min(...pts.map((q) => q.y0)),
        r = Math.max(...pts.map((q) => q.x1)),
        bt = Math.max(...pts.map((q) => q.y1));
      return {
        l,
        t,
        w: r - l,
        h: bt - t,
        rects: pts.map((q) => ({
          l: q.x0 - l,
          t: q.y0 - t,
          w: Math.max(1, q.x1 - q.x0),
          h: Math.max(1, q.y1 - q.y0),
          c: q.c,
          br: q.br,
          tx: q.tx,
        })),
      };
    };
    const F = 1.25,
      W1 = 1.15;
    // coffee bar: a mid-century credenza set lengthwise against the right wall, seen from its end
    const coffee = [
      [285, 176, 14, 4, SH],
      [287, 148, 12, 26, '#A87048'],
      [287, 148, 1, 26, '#C08A5C'],
      [298, 148, 1, 26, '#94603A'],
      [286, 148, 1, 26, '#7A4A2A'],
      [286, 174, 13, 4, '#7A4A2A'],
      [286, 174, 13, 1, '#5E3820'],
      [288, 175, 9, 2, '#2F6B6E'],
      [290, 175, 1, 2, '#255659'],
      [293, 175, 1, 2, '#255659'],
      [296, 175, 1, 2, '#255659'],
      [287, 178, 1, 2, '#3A2416'],
      [297, 178, 1, 2, '#3A2416'],
      [290, 148, 8, 1, '#D8DCDE'],
      [290, 149, 8, 9, '#B9BEC2'],
      [297, 149, 1, 9, '#9AA0A4'],
      [291, 146, 2, 2, CRM],
      [294, 146, 2, 2, '#2F6B6E'],
      [293, 150, 2, 2, '#F4F1EA'],
      [293, 150, 1, 1, '#C8582B'],
      [296, 151, 1, 1, '#F2B04A'],
      [288, 152, 2, 2, '#6E7478'],
      [285, 153, 3, 1, '#1F1F1F'],
      [288, 155, 2, 2, CRM],
      [288, 155, 2, 1, '#5A3218'],
      [287, 157, 4, 1, '#3E4347'],
      [292, 157, 4, 1, '#2A2624'],
      [292, 158, 4, 2, '#E3E0DA'],
      [293, 158, 2, 2, '#5A3218'],
      [292, 160, 4, 4, '#2A2624'],
      [293, 162, 2, 1, '#6E7478'],
      [289, 165, 3, 3, '#C8582B'],
      [289, 165, 3, 1, '#5A3218'],
      [292, 166, 1, 1, '#C8582B'],
      [290, 163, 1, 1, '#F4F1EA'],
      [291, 162, 1, 1, '#F4F1EA'],
      [294, 166, 3, 5, '#DDE3E6'],
      [294, 168, 3, 3, '#EDE3D2'],
      [294, 167, 3, 1, '#7A4A2A'],
      [296, 163, 1, 4, '#1F1F1F'],
    ];
    const obj = (key, name, label, list, ax, ay, nx, ny, f, tagT) => ({
      key,
      name,
      label,
      tagT,
      ...place(list, ax, ay, f, nx, ny),
      z: ny,
    });
    // last argument: label offset from the object's top. The bookshelf and kitchen touch the top of the room,
    // which clips anything above it, so their labels sit inside them.
    this.objDefs = [
      obj(
        'books',
        'Bookshelf · favourite books',
        'Bookshelf: favourite books',
        books.filter((r) => r[1] >= 8),
        46,
        52,
        46,
        56,
        W1,
        12,
      ),
      obj('tv', 'TV · shows & films', 'TV: favourite shows and films', tv, 147, 54, 147, 57, W1, -42),
      obj('kitchen', 'Kitchen · what’s in my fridge', 'Kitchen: what’s in my fridge', k, 298, 53, 298, 57, W1, 12),
      obj(
        'coffee',
        'Coffee bar · make an iced latte',
        'Coffee bar: make an iced latte',
        coffee,
        300,
        180,
        300,
        180,
        1.45,
        -42,
      ),
      obj('records', 'Record player · albums', 'Record player: favourite albums', rec, 20, 138, 20, 138, F, -42),
      {
        ...obj('dineN', 'Chair · sit down to eat', 'Dining chair: sit down to eat', chN, 234, 92, 234, 92, F, -42),
        z: 80,
      },
      {
        ...obj('dineW', 'Chair · sit down to eat', 'Dining chair: sit down to eat', chW, 234, 92, 234, 92, F, -42),
        z: 96,
      },
      {
        ...obj('dineE', 'Chair · sit down to eat', 'Dining chair: sit down to eat', chE, 234, 92, 234, 92, F, -42),
        z: 96,
      },
      {
        ...obj(
          'dineS',
          'Dining table · favourite dishes',
          'Dining table: favourite dishes',
          dtable,
          234,
          92,
          234,
          92,
          F,
          -42,
        ),
        z: 100,
      },
      {
        ...obj('dineS', 'Chair · sit down to eat', 'Dining chair: sit down to eat', chS, 234, 92, 234, 92, F, -42),
        z: 120,
      },
      { ...obj('tv', 'Sofa · sit & watch TV', 'Sofa: sit down and watch TV', sofa, 147, 102, 147, 111, F, -42), z: 94 },
    ];

    // ---- avatar: girl with long hair, bow and dress (12 x 17)
    const C = {
      k: '#2E2620',
      h: '#3A2A24',
      H: '#5C463A',
      s: '#F2D0B4',
      d: '#E5B99A',
      e: '#2E2620',
      b: '#EFC4AC',
      r: '#C9785B',
      t: CRM,
      T: '#E3D6C0',
      w: '#FFFFFF',
      j: '#6F8EAD',
      J: '#5B7A99',
    };
    const art = (rows) => {
      const out = [];
      rows.forEach((row, y) => {
        let x = 0;
        while (x < row.length) {
          const ch = row[x];
          if (ch === '.') {
            x++;
            continue;
          }
          let w = 1;
          while (row[x + w] === ch) w++;
          out.push({ l: x * 5, t: y * 5, w: w * 5, h: 5, c: C[ch] });
          x += w;
        }
      });
      return out;
    };
    const top = [
      '...kkkkkk...',
      '..khhHHhhk..',
      '.khHhhhhhhk.',
      '.khhhhhhhhk.',
      '.khsssssshk.',
      '.khessssehk.',
      '.khbssssbhk.',
      '.khsssssshk.',
      '.khhkttkhhk.',
      '.khttttttthk',
      'khhttttttthk',
      'ksTttttttTsk',
      '.kTttttttTk.',
      '.kjjjjjjjjk.',
      '.kJjjkkjjJk.',
    ];
    this.sitBack = art([
      '...kkkkkk...',
      '..khhHHhhk..',
      '.khHhhhhhhk.',
      '.khhhhhhhhk.',
      '.khhhhhhhhk.',
      '.khhhhhhhhk.',
      '.khhhhhhhhk.',
      '.khhhhhhhhk.',
      'kttkhhhhkttk',
      'ktttkhhktttk',
      'kTttthhtttTk',
      'kTttttttttTk',
      'kTttttttttTk',
    ]);
    this.sitFront = art(top);
    this.frames = [
      art(top.concat(['.kjjk..kjjk.', '.kkkk..kkkk.'])),
      art(top.concat(['..kjjkkjjk..', '..kkkk.kkkk.'])),
    ];
    // stand point (feet) and camera focus for each zone
    this.spots = {
      books: { x: 46, y: 62, fx: 46, fy: 30, z: 2.8 },
      tv: { x: 147, y: 103, fx: 147, fy: 60, z: 1.9, sit: true },
      kitchen: { x: 254, y: 64, fx: 258, fy: 32, z: 2.8 },
      records: { x: 60, y: 112, fx: 36, fy: 108, z: 3 },
      coffee: { x: 268, y: 170, fx: 286, fy: 156, z: 3 },
      dineN: { x: 234, y: 89, fx: 234, fy: 86, z: 2.4, sit: true, pose: 'front', face: 1, up: [234, 72] },
      dineS: { x: 234, y: 112, fx: 234, fy: 90, z: 2.4, sit: true, up: [234, 122] },
      dineW: { x: 213, y: 98, fx: 232, fy: 88, z: 2.4, sit: true, pose: 'front', face: 1, az: 104, up: [204, 104] },
      dineE: { x: 255, y: 98, fx: 236, fy: 88, z: 2.4, sit: true, pose: 'front', face: -1, az: 104, up: [262, 106] },
    };
    this.state = {
      x: 160,
      y: 194,
      dur: 0,
      walking: false,
      frame: 0,
      face: 1,
      spot: null,
      zoom: false,
      ui: false,
      pick: 0,
      rec: null,
      lift: null,
      disc: false,
      sink: false,
      bookSel: null,
      fly: null,
      out: true,
    };
  }
  componentDidMount() {
    this.t4 = setTimeout(() => {
      this.walkTo(160, 156, null);
      this.setState({ out: false });
    }, 500);
    this.iv = setInterval(() => {
      if (this.state.walking) this.setState({ frame: 1 - this.state.frame });
    }, 140);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    clearInterval(this.ci);
    clearTimeout(this.t1);
    clearTimeout(this.t2);
    clearTimeout(this.t3);
    clearTimeout(this.t4);
    clearTimeout(this.t5);
    clearTimeout(this.t6);
    clearTimeout(this.t7);
    (this.bt || []).forEach(clearTimeout);
    (this.rt || []).forEach(clearTimeout);
    if (typeof window !== 'undefined') cancelAnimationFrame(this.raf);
  }
  tvVid() {
    return typeof document === 'undefined' ? null : document.querySelector('[data-tvclip]');
  }
  tryClip() {
    clearTimeout(this.t3);
    this.t3 = setTimeout(() => {
      const v = this.tvVid();
      if (!v) return;
      try {
        v.currentTime = 0;
      } catch (e) {}
      v.muted = false;
      const p = v.play();
      this.setState({ snd: true });
      if (p && p.catch)
        p.catch(() => {
          v.muted = true;
          v.play().catch(() => {});
          this.setState({ snd: false });
        });
    }, 80);
  }
  recAudio(on) {
    const v = typeof document === 'undefined' ? null : document.querySelector('[data-recaudio]');
    if (!v) return;
    if (on) {
      try {
        v.currentTime = 0;
      } catch (e) {}
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    } else v.pause();
  }
  spinDisc(on) {
    if (typeof window === 'undefined') return;
    cancelAnimationFrame(this.raf);
    if (!on) return;
    let last = performance.now();
    const step = (t) => {
      const el = document.querySelector('[data-vinyl]');
      if (!el || !this.state.playing) return;
      this.vAng = ((this.vAng || 0) + (t - last) * 0.072) % 360;
      last = t;
      el.style.transform = 'rotate(' + this.vAng.toFixed(1) + 'deg)';
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  openBook(k, e) {
    if (this.bookBusy || this.state.fly) return;
    const t = e && (e.currentTarget || e.target),
      btn = t && t.closest ? t.closest('.bkspine') : null,
      box = btn && btn.closest('[data-books]');
    if (!btn || !box) return;
    this.bookBusy = true;
    const R = box.getBoundingClientRect(),
      r = btn.getBoundingClientRect(),
      z = R.width / 1280;
    const sp = this._spine[k],
      w = sp[2],
      h = sp[3];
    // start exactly where the spine sits, minus its hover lift
    const fly = { k, x0: (r.left - R.left) / z, y0: (r.top - R.top) / z + 14, w, h, stage: 0 };
    this.setState({ fly, bookSel: k });
    const T = (fn, ms) => {
      this.bt = this.bt || [];
      this.bt.push(setTimeout(fn, ms));
    };
    T(() => this.setState({ fly: Object.assign({}, fly, { stage: 3 }) }), 30); // ease out of its gap
    T(() => this.setState({ fly: Object.assign({}, fly, { stage: 1 }) }), 330); // come forward, spine still facing you
    T(() => this.setState({ fly: Object.assign({}, fly, { stage: 2 }) }), 900); // turn to show the front cover
    T(() => {
      this.bookBusy = false;
    }, 1650);
  }
  closeBook() {
    const f = this.state.fly;
    if (!f || this.bookBusy) return;
    this.bookBusy = true;
    const T = (fn, ms) => {
      this.bt = this.bt || [];
      this.bt.push(setTimeout(fn, ms));
    };
    this.setState({ fly: Object.assign({}, f, { stage: 1 }) });
    T(() => this.setState({ fly: Object.assign({}, f, { stage: 3 }) }), 650);
    T(() => this.setState({ fly: Object.assign({}, f, { stage: 0 }) }), 1150);
    T(() => {
      this.setState({ fly: null, bookSel: null });
      this.bookBusy = false;
    }, 1560);
  }
  pickRecord(i) {
    if (this.busy) return;
    this.busy = true;
    const T = (fn, ms) => {
      this.rt = this.rt || [];
      this.rt.push(setTimeout(fn, ms));
    };
    const st = this.state,
      cur = st.lift,
      back = cur === i;
    let t = 0;
    if (cur != null) {
      // needle off, vinyl off the platter, album back into its slot
      if (st.playing || st.arm) {
        this.armSet(false);
        t = 550;
      }
      T(() => this.setState({ disc: false }), t);
      T(() => this.setState({ lift: null }), t + 350);
      t += 350 + 650;
    }
    if (back) {
      T(() => {
        this.setState({ rec: null });
        this.busy = false;
      }, t);
      return;
    }
    // next album up out of the rack, then the vinyl appears, then the needle drops
    T(() => this.setState({ lift: i, sink: true }), t);
    T(() => {
      this.vAng = 0;
      const vEl = document.querySelector('[data-vinyl]');
      if (vEl) vEl.style.transform = 'rotate(0deg)';
      this.setState({ sink: false, rec: i, disc: true });
    }, t + 600);
    T(() => {
      this.busy = false;
      this.armSet(true);
    }, t + 1050);
  }
  armSet(on) {
    if (on && (this.state.rec == null || !this.state.disc)) on = false;
    this.setState({ arm: on ? 24 : 0, armDrag: false, playing: on });
    this.recAudio(on);
    setTimeout(() => this.spinDisc(on), 0);
  }
  armAngle(ev) {
    const r = this.ttEl.getBoundingClientRect(),
      k = r.width / 520;
    const px = (ev.clientX - r.left) / k,
      py = (ev.clientY - r.top) / k;
    return Math.max(0, Math.min(34, (Math.atan2(450 - px, py - 70) * 180) / Math.PI - 7));
  }
  armDown(e) {
    if (e.stopPropagation) e.stopPropagation();
    if (e.preventDefault) e.preventDefault();
    const t = e.currentTarget || e.target;
    this.ttEl = t && t.closest ? t.closest('[data-tt]') : null;
    if (!this.ttEl) return;
    const x0 = e.clientX,
      y0 = e.clientY;
    let moved = false;
    if (this.state.playing) this.recAudio(false);
    const mv = (ev) => {
      if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 4) moved = true;
      if (moved) this.setState({ arm: this.armAngle(ev), armDrag: true, playing: false });
    };
    const up = () => {
      window.removeEventListener('pointermove', mv, true);
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', up, true);
      if (!moved) this.armSet(!this.state.playing);
      else this.armSet((this.state.arm || 0) >= 12);
    };
    window.addEventListener('pointermove', mv, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', up, true);
  }
  exitRoom() {
    this.exiting = true;
    this.walkTo(160, 180, null);
  }
  // big furniture footprints on the floor, in room units (feet positions the sprite can't stand on)
  blocks() {
    return [
      [103, 95, 191, 114], // sofa
      [205, 79, 263, 115], // dining table and its four chairs
      [16, 94, 55, 142], // record cabinet
      [273, 148, 304, 184], // coffee cart
    ];
  }
  isBlocked(x, y) {
    return this.blocks().some((r) => x > r[0] && x < r[2] && y > r[1] && y < r[3]);
  }
  clearLine(a, b) {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]));
    for (let i = 1; i < n; i++) {
      const t = i / n;
      if (this.isBlocked(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false;
    }
    return true;
  }
  nearestFree(p) {
    let best = null,
      bd = 1e9;
    for (let x = 24; x <= 296; x += 2)
      for (let y = 56; y <= 180; y += 2) {
        if (this.isBlocked(x, y)) continue;
        const d = Math.hypot(x - p[0], y - p[1]);
        if (d < bd) {
          bd = d;
          best = [x, y];
        }
      }
    return best || p;
  }
  // a route from a to b that goes around the furniture (grid A*, then straightened)
  route(a, b) {
    const pre = [],
      post = [];
    if (this.isBlocked(a[0], a[1])) {
      a = this.nearestFree(a);
      pre.push(a);
    }
    let goal = b;
    if (this.isBlocked(b[0], b[1])) {
      goal = this.nearestFree(b);
      post.push(b);
    }
    if (this.clearLine(a, goal)) return pre.concat([goal], post);
    const G = 4,
      X0 = 24,
      Y0 = 56,
      nx = Math.floor((296 - X0) / G) + 1,
      ny = Math.floor((180 - Y0) / G) + 1;
    const P = (i, j) => [X0 + i * G, Y0 + j * G],
      free = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && !this.isBlocked(...P(i, j));
    const near = (q) => {
      let bi = 0,
        bj = 0,
        bd = 1e9;
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < ny; j++) {
          if (!free(i, j)) continue;
          const c = P(i, j),
            d = Math.hypot(c[0] - q[0], c[1] - q[1]) + (this.clearLine(q, c) ? 0 : 1000);
          if (d < bd) {
            bd = d;
            bi = i;
            bj = j;
          }
        }
      return [bi, bj];
    };
    const s0 = near(a),
      g0 = near(goal),
      key = (i, j) => i * 1000 + j;
    const open = [[s0[0], s0[1]]],
      gs = { [key(...s0)]: 0 },
      from = {},
      h = (i, j) => Math.hypot(i - g0[0], j - g0[1]);
    const done = {};
    while (open.length) {
      let bi = 0;
      for (let k = 1; k < open.length; k++)
        if (gs[key(...open[k])] + h(...open[k]) < gs[key(...open[bi])] + h(...open[bi])) bi = k;
      const [ci, cj] = open.splice(bi, 1)[0],
        ck = key(ci, cj);
      if (ci === g0[0] && cj === g0[1]) break;
      if (done[ck]) continue;
      done[ck] = 1;
      for (let di = -1; di <= 1; di++)
        for (let dj = -1; dj <= 1; dj++) {
          if (!di && !dj) continue;
          const ni = ci + di,
            nj = cj + dj;
          if (!free(ni, nj)) continue;
          if (di && dj && (!free(ci + di, cj) || !free(ci, cj + dj))) continue;
          const nk = key(ni, nj),
            g = gs[ck] + (di && dj ? 1.414 : 1);
          if (gs[nk] == null || g < gs[nk]) {
            gs[nk] = g;
            from[nk] = [ci, cj];
            open.push([ni, nj]);
          }
        }
    }
    let path = [],
      c = g0;
    if (gs[key(...g0)] == null) return pre.concat([goal], post);
    while (c) {
      path.unshift(P(...c));
      c = from[key(...c)];
    }
    path = [a].concat(path, [goal]);
    // pull the string tight: skip any corner we can see past
    const out = [];
    let i = 0;
    while (i < path.length - 1) {
      let j = path.length - 1;
      while (j > i + 1 && !this.clearLine(path[i], path[j])) j--;
      out.push(path[j]);
      i = j;
    }
    return pre.concat(out, post);
  }
  walkTo(x, y, spot) {
    (this.rt || []).forEach(clearTimeout);
    this.rt = [];
    this.busy = false;
    (this.bt || []).forEach(clearTimeout);
    this.bt = [];
    this.bookBusy = false;
    if (this.state.zoom) return;
    const ex = this.exiting;
    this.exiting = false;
    clearTimeout(this.t5);
    clearTimeout(this.t1);
    clearTimeout(this.t2);
    clearInterval(this.ci);
    // where the sprite actually is right now (it may be mid-walk)
    let cur = [this.state.x, this.state.y];
    const el = typeof document === 'undefined' ? null : document.querySelector('[data-av]');
    if (el && this.state.walking) {
      const cs = getComputedStyle(el),
        l = parseFloat(cs.left),
        t = parseFloat(cs.top);
      if (isFinite(l) && isFinite(t)) cur = [Math.round((l + 30) / this.S), Math.round((t + 85) / this.S)];
    }
    const pts = this.route(cur, [x, y]);
    this.setState({
      playing: false,
      arm: 0,
      cst: 0,
      cf: 12,
      dg: null,
      spot,
      pick: 0,
      rec: null,
      lift: null,
      disc: false,
      sink: false,
      hov: null,
      bookSel: null,
      fly: null,
    });
    const finish = () => {
      const sp2 = spot && this.spots[spot];
      this.setState({
        walking: false,
        frame: 0,
        zoom: !!spot,
        sit: !!(sp2 && sp2.sit),
        face: sp2 && sp2.face ? sp2.face : this.state.face,
      });
      if (spot)
        this.setState({
          seen: Object.assign({}, this.state.seen, { [spot.slice(0, 4) === 'dine' ? 'dine' : spot]: 1 }),
        });
      if (ex) {
        this.exiting = false;
        this.setState({ x: 160, y: 196, dur: 0.6, walking: true, out: true });
        this.t5 = setTimeout(() => {
          this.setState({ walking: false });
          try {
            localStorage.setItem('aazel-door', String(Date.now()));
          } catch (e) {}
          const a = typeof document === 'undefined' ? null : document.querySelector('[data-exit]');
          if (a) a.click();
        }, 650);
      }
      if (spot)
        this.t2 = setTimeout(() => {
          this.setState({ ui: true });
          if (spot === 'tv') this.tryClip();
        }, 850);
    };
    const leg = (i, from) => {
      if (i >= pts.length) {
        finish();
        return;
      }
      const p = pts[i],
        dx = p[0] - from[0],
        dy = p[1] - from[1],
        dist = Math.hypot(dx, dy) * this.S,
        dur = Math.max(0.12, dist / 220);
      this.setState({ x: p[0], y: p[1], dur, walking: true, face: dx < -0.5 ? -1 : dx > 0.5 ? 1 : this.state.face });
      this.t1 = setTimeout(() => leg(i + 1, p), dur * 1000);
    };
    leg(0, cur);
  }
  // ---- coffee close-up: a 200 x 124 pixel counter (4px pixels). Stages alternate between a thing to do and a short animation.
  coffeeStages() {
    return [
      {
        it: 'pf',
        grab: [33, 52, 46, 16],
        tgt: [68, 48, 38, 30],
        next: 1,
        say: 'Drag the portafilter over to the grinder',
      },
      { anim: true, say: 'Grinding…' },
      {
        it: 'tamper',
        grab: [123, 66, 16, 22],
        tgt: [94, 60, 32, 34],
        next: 3,
        say: 'Press the grounds down with the tamper',
      },
      { anim: true, say: 'Tamping…' },
      {
        it: 'pf',
        grab: [97, 75, 46, 15],
        tgt: [26, 42, 38, 30],
        next: 5,
        say: 'Lock the portafilter back into the machine',
      },
      { it: 'button', grab: [32, 27, 12, 10], next: 6, say: 'Press the brew button to pull the shot' },
      { anim: true, say: 'Pulling the shot…' },
      { it: 'ice', grab: [163, 60, 24, 28], tgt: [134, 26, 32, 64], next: 8, say: 'Scoop some ice into the glass' },
      { anim: true, say: 'Ice in…' },
      {
        it: 'milk',
        grab: [185, 47, 16, 42],
        tgt: [130, 14, 44, 76],
        next: 10,
        say: 'Pour the milk into the glass',
      },
      { anim: true, say: 'Pouring the milk…' },
      {
        it: 'shot',
        grab: [35, 64, 18, 18],
        tgt: [130, 14, 44, 76],
        next: 12,
        say: 'Pour the espresso over the top',
      },
      { anim: true, say: 'Adding the espresso…' },
      { anim: true, frames: 36, say: 'Stirring…' },
      { say: 'Done. Iced latte ☕' },
    ];
  }
  coffeeScene(st, f, dg) {
    const o = [],
      R = (x, y, w, h, c) => o.push([x, y, w, h, c]);
    const K = '#2E2620',
      CRM = '#FFF6EA',
      ST = '#B9BEC2',
      ST2 = '#D8DCDE',
      ST3 = '#9AA0A4',
      DK = '#2A2624',
      CF = '#5A3218',
      CF2 = '#3E2210',
      CREMA = '#C9945A';
    const ICE = 'rgba(235,245,250,.7)',
      MILK = '#FBF6EC',
      GL = '#E8EEF0',
      TL = '#2F6B6E',
      WOOD = '#7A4A2A';
    const dragging = (it) => dg && dg.it === it,
      late = [],
      lift = (i0) => late.push(...o.splice(i0));
    // wall tiles, shelf
    R(0, 0, 200, 88, '#D6C3A3');
    for (let y = 7; y < 88; y += 8) {
      R(0, y, 200, 1, '#C7B08B');
      for (let x = y % 16 === 7 ? 0 : 8; x < 200; x += 16) R(x, y - 7, 1, 7, '#C7B08B');
    }
    R(112, 18, 84, 3, WOOD);
    R(112, 21, 84, 1, '#5E3820');
    R(117, 10, 8, 8, '#C8582B');
    R(125, 12, 2, 4, '#C8582B');
    R(131, 10, 8, 8, TL);
    R(139, 12, 2, 4, TL);
    R(145, 10, 8, 8, CRM);
    R(153, 12, 2, 4, CRM);
    R(162, 6, 10, 12, '#B9842A');
    R(162, 6, 10, 2, '#D9A033');
    R(164, 3, 6, 3, '#E6D3A8');
    R(178, 8, 9, 10, '#5E6B4A');
    R(176, 4, 4, 4, '#88A97F');
    R(181, 1, 4, 6, '#6E9068');
    R(185, 3, 4, 4, '#A6C49B');
    // counter
    R(0, 88, 200, 4, '#C08A5C');
    R(0, 88, 200, 1, '#D4A274');
    R(0, 92, 200, 4, '#A87048');
    R(0, 96, 200, 28, WOOD);
    R(0, 96, 200, 2, '#5E3820');
    for (let x = 0; x < 200; x += 50) {
      R(x + 2, 100, 46, 22, '#8A5634');
      R(x + 2, 100, 46, 1, '#94603A');
      R(x + 24, 108, 2, 6, '#D9A033');
    }
    // espresso machine
    R(12, 18, 52, 3, '#6E7478');
    R(16, 11, 8, 7, CRM);
    R(24, 13, 2, 3, CRM);
    R(30, 11, 8, 7, TL);
    R(38, 13, 2, 3, TL);
    R(44, 11, 8, 7, CRM);
    R(52, 13, 2, 3, CRM);
    R(10, 21, 56, 1, ST2);
    R(10, 22, 56, 62, ST);
    R(10, 22, 2, 62, ST2);
    R(62, 22, 4, 62, ST3);
    R(22, 40, 32, 1, ST2);
    R(16, 26, 44, 12, '#2A2E31');
    R(19, 27, 10, 10, ST3);
    R(20, 28, 8, 8, '#F4F1EA');
    R(21, 31, 1, 1, '#2A2E31');
    R(26, 29, 1, 1, '#2A2E31');
    const brewing = st === 6 && f < 12;
    const nd = brewing
      ? [
          [24, 32],
          [25, 31],
          [26, 30],
        ]
      : [
          [24, 32],
          [23, 33],
          [22, 34],
        ];
    nd.forEach(([x, y]) => R(x, y, 1, 1, '#C8582B'));
    const btnHot = st === 5;
    R(33, 28, 10, 8, '#1F1F1F');
    R(34, 29, 8, 6, brewing ? '#F2B04A' : btnHot ? '#E07A3C' : '#6E7478');
    R(34, 29, 8, 1, 'rgba(255,255,255,.35)');
    R(46, 29, 6, 6, '#6E7478');
    R(54, 30, 3, 3, brewing ? '#F2B04A' : '#3E4347');
    R(32, 44, 26, 2, ST2);
    R(32, 46, 26, 6, '#6E7478');
    R(34, 52, 22, 3, '#5A5F63');
    R(62, 44, 2, 26, '#6E7478');
    R(62, 70, 4, 2, '#6E7478');
    R(18, 80, 40, 4, '#3E4347');
    for (let x = 19; x < 58; x += 3) R(x, 80, 1, 1, DK);
    R(12, 84, 6, 4, DK);
    R(58, 84, 6, 4, DK);
    // grinder
    R(73, 4, 22, 3, DK);
    R(74, 7, 20, 17, 'rgba(255,255,255,.35)');
    R(74, 7, 1, 17, GL);
    R(93, 7, 1, 17, GL);
    const beanTop = st >= 2 ? 14 : 11;
    R(75, beanTop, 18, 24 - beanTop, CF);
    for (let y = beanTop + 1; y < 24; y += 3) for (let x = 76 + (y % 2) * 2; x < 92; x += 5) R(x, y, 2, 1, '#7A4A2A');
    R(78, 24, 12, 3, DK);
    R(72, 27, 22, 57, DK);
    R(72, 27, 2, 57, '#4A4642');
    R(80, 32, 6, 6, ST);
    R(82, 34, 2, 2, DK);
    R(84, 48, 6, 4, '#6E7478');
    R(76, 60, 16, 2, '#6E7478');
    R(70, 84, 26, 4, DK);
    // tamping mat
    R(98, 86, 28, 2, '#3E4347');
    // the portafilter: basket, spouts, handle; fill 0..1 of loose grounds, or tamped
    const pf = (bx, by, fill, tamped) => {
      R(bx - 1, by, 22, 2, ST2);
      R(bx, by + 2, 20, 4, ST3);
      R(bx + 2, by + 6, 16, 2, ST3);
      R(bx + 6, by + 8, 2, 3, '#6E7478');
      R(bx + 12, by + 8, 2, 3, '#6E7478');
      R(bx + 21, by + 2, 17, 3, '#1F1F1F');
      R(bx + 21, by + 2, 17, 1, '#3A3A3A');
      R(bx + 37, by + 1, 4, 5, '#1F1F1F');
      if (tamped) {
        R(bx + 1, by, 18, 2, CF2);
        R(bx + 1, by, 18, 1, CF);
      } else if (fill > 0) {
        const h = Math.max(1, Math.round(fill * 5));
        for (let i = 0; i < h; i++)
          R(bx + 2 + i * 2, by - i, 16 - i * 4 > 0 ? 16 - i * 4 : 2, 1, i % 2 ? CF : '#6B3E1E');
        R(bx + 1, by, 18, 2, CF);
      }
    };
    const pfFill = st < 1 ? 0 : st === 1 ? Math.min(1, f / 10) : 1,
      pfTamped = st > 3 || (st === 3 && f >= 6);
    let hand = null;
    if (dragging('pf')) {
      const i0 = o.length;
      pf(dg.x - dg.ox, dg.y - dg.oy, pfFill, pfTamped);
      lift(i0);
      hand = [dg.x, dg.y];
    } else if (st <= 0 || st >= 5) pf(35, 55, pfFill, pfTamped);
    else if (st === 1) {
      pf(77, 62, pfFill, false);
      if (f < 12) {
        R(86, 52, 2, 10 - Math.round(pfFill * 3), CF);
        R(85, 54, 1, 1, CF);
        R(88, 57, 1, 1, CF);
      }
      hand = f < 12 ? [113, 65] : null;
    } else pf(100, 80, pfFill, pfTamped);
    // tamper
    const tamper = (cx, by) => {
      R(cx - 4, by - 16, 8, 5, '#5E3820');
      R(cx - 4, by - 16, 8, 1, '#7A4A2A');
      R(cx - 2, by - 11, 4, 8, WOOD);
      R(cx - 5, by - 3, 10, 3, ST3);
      R(cx - 5, by - 3, 10, 1, ST2);
    };
    R(124, 86, 14, 2, '#3E4347');
    if (dragging('tamper')) {
      const i0 = o.length;
      tamper(dg.x - dg.ox, dg.y - dg.oy);
      lift(i0);
      hand = [dg.x, dg.y];
    } else if (st === 3 && f < 12) {
      const y = [0, 2, 2, 0][f % 4];
      const i0 = o.length;
      tamper(110, 80 + y);
      lift(i0);
      hand = [113, 66 + y];
    } else tamper(131, 86);
    // shot glass on the drip tray
    const shotL =
      st < 6 ? 0 : st === 6 ? Math.min(9, Math.round(f * 0.8)) : st < 12 ? 9 : st === 12 ? Math.max(0, 9 - f) : 0;
    const shotGlass = (x, y, lvl) => {
      R(x, y, 1, 12, GL);
      R(x + 11, y, 1, 12, GL);
      R(x, y + 11, 12, 1, GL);
      R(x + 1, y, 10, 11, 'rgba(255,255,255,.15)');
      if (lvl) {
        R(x + 1, y + 11 - lvl, 10, lvl, CF);
        R(x + 1, y + 11 - lvl, 10, 1, CREMA);
      }
      R(x + 2, y + 1, 1, 8, 'rgba(255,255,255,.5)');
    };
    if (dragging('shot')) {
      const i0 = o.length;
      shotGlass(dg.x - dg.ox, dg.y - dg.oy, shotL);
      lift(i0);
      hand = [dg.x, dg.y];
    } else if (st === 12 && f < 12) {
      R(144, 22, 12, 10, GL);
      R(145, 23, 10, 8, CF);
      R(144, 22, 12, 1, '#FFFFFF');
      R(143, 31, 2, 1, GL);
      const top = 64 - Math.min(6, Math.round(f / 2));
      R(144, 32, 2, top - 32, CF);
      hand = [158, 26];
    } else if (st < 12 || st >= 13) shotGlass(38, 68, shotL);
    if (brewing && f >= 1 && f < 11) {
      R(41, 66, 1, 79 - shotL - 66, CF);
      R(47, 66, 1, 79 - shotL - 66, CF);
      hand = hand || [38, 32];
    }
    if (brewing && !hand) hand = [38, 32];
    // the tall glass and what's in it
    const iceN = st < 8 ? 0 : st === 8 ? Math.min(3, Math.floor(f / 4)) : 3;
    const milkL = st < 10 ? 0 : st === 10 ? Math.min(22, Math.round(f * 1.9)) : 22;
    const espL = st < 12 ? 0 : st === 12 ? Math.min(6, Math.round(f / 2)) : 6;
    R(142, 44, 16, 42, 'rgba(255,255,255,.14)');
    // stirring (stage 13) blends the espresso and milk into one latte colour
    const mix = st < 13 ? 0 : st === 13 ? Math.max(0, Math.min(1, (f - 5) / 26)) : 1;
    const hx2 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
      LATTE = hx2('#DDB68C');
    const lerpC = (c, t) => {
      const a = hx2(c);
      return 'rgb(' + a.map((v, i) => Math.round(v + (LATTE[i] - v) * t)).join(',') + ')';
    };
    if (mix > 0) {
      const top = 86 - milkL - espL;
      for (let y = top; y < 86; y++) {
        const base = y < top + espL ? '#7A4A2A' : MILK,
          w = 0.22 * Math.sin(y * 0.8 + f * 0.9) * (1 - mix);
        R(142, y, 16, 1, lerpC(base, Math.max(0, Math.min(1, mix * 1.25 - 0.1 + w))));
        if (mix < 0.9 && y >= top + espL && (y + f) % 3 === 0) {
          const sx = 143 + Math.round(6.5 + 6 * Math.sin(y * 0.45 + f * 0.8));
          R(sx, y, 2, 1, lerpC('#7A4A2A', Math.min(1, mix * 1.3 + 0.2)));
        }
      }
      R(142, top, 16, 1, lerpC('#E9D4B8', 1 - mix));
      if (mix >= 1) {
        R(142, top, 16, 1, '#F1E0C8');
        R(144, top + 1, 3, 1, '#E3C49F');
        R(151, top + 1, 4, 1, '#E3C49F');
      }
    } else {
      if (milkL) {
        R(142, 86 - milkL, 16, milkL, MILK);
        R(142, 86 - milkL, 16, 1, '#FFFFFF');
      }
      if (espL) {
        const t = 86 - milkL - espL;
        R(142, t, 16, espL, '#7A4A2A');
        R(142, t, 16, 1, '#A87048');
        R(144, t + espL, 4, 2, '#C9A27A');
        R(151, t + espL, 3, 3, '#D9B48A');
        R(147, t + espL + 2, 2, 2, '#C9A27A');
      }
    }
    const cubes = [
      [143, 79],
      [150, 78],
      [146, 71],
    ];
    for (let i = 0; i < 3; i++) {
      if (i < iceN) {
        const [cx, cy] = cubes[i];
        R(cx, cy, 7, 7, ICE);
        R(cx, cy, 7, 1, '#FFFFFF');
        R(cx, cy, 1, 7, '#FFFFFF');
        R(cx + 5, cy + 5, 2, 2, 'rgba(160,190,210,.6)');
      } else if (st === 8 && f < 12 && i === iceN) {
        const y = 30 + (f % 4) * 10;
        R(147, y, 6, 6, ICE);
        R(147, y, 6, 1, '#FFFFFF');
      }
    }
    R(140, 44, 2, 44, GL);
    R(158, 44, 2, 44, GL);
    R(140, 86, 20, 2, GL);
    R(143, 47, 1, 34, 'rgba(255,255,255,.6)');
    if (st === 8 && f < 12) hand = [152, 24];
    // the straw slides in, stirs, then rests against the rim
    const straw = (bx, by, tx, ty) => {
      const n = Math.max(Math.abs(by - ty), 1);
      for (let i = 0; i <= n; i++) {
        const y = ty + i,
          x = Math.round(tx + ((bx - tx) * i) / n);
        R(x, y, 2, 1, '#1F1F1F');
      }
      R(tx, ty, 2, 1, '#4A4A4A');
    };
    if (st === 13) {
      const dip = Math.min(1, f / 5),
        bot = Math.round(44 + 40 * dip),
        sw = f >= 5 && f < 31 ? Math.sin((f - 5) * 0.75) : 0;
      const bx = Math.round(150 + 5 * sw),
        tx = Math.round(153 + 2 * sw),
        ty = bot - 58;
      straw(bx, bot, tx, ty);
      hand = f < 33 ? [tx + 2, ty + 5] : null;
    } else if (st >= 14) straw(154, 84, 154, 26);
    // ice bucket
    R(165, 70, 20, 2, ST2);
    R(166, 72, 18, 16, ST);
    R(166, 72, 2, 16, ST2);
    R(181, 72, 3, 16, ST3);
    R(163, 75, 3, 2, ST3);
    R(184, 75, 3, 2, ST3);
    const iceCube = (x, y) => {
      R(x, y, 6, 6, ICE);
      R(x, y, 6, 1, '#FFFFFF');
      R(x, y, 1, 6, '#FFFFFF');
    };
    if (st < 8) {
      iceCube(168, 65);
      iceCube(175, 64);
      iceCube(171, 60);
    } else {
      iceCube(170, 66);
    }
    if (dragging('ice')) {
      const i0 = o.length;
      const x = dg.x - 8,
        y = dg.y - 8;
      R(x - 2, y + 8, 18, 6, ST3);
      R(x - 2, y + 8, 18, 1, ST2);
      iceCube(x, y + 2);
      iceCube(x + 7, y + 1);
      iceCube(x + 3, y - 4);
      lift(i0);
      hand = [dg.x + 8, dg.y + 12];
    }
    // milk carton
    const carton = (x, y) => {
      R(x, y + 6, 12, 30, '#FBF8F1');
      R(x + 2, y, 8, 6, '#FBF8F1');
      R(x + 4, y - 2, 4, 2, '#6F8EAD');
      R(x, y + 16, 12, 8, '#6F8EAD');
      R(x + 10, y + 6, 2, 30, '#E3E0DA');
      R(x + 3, y + 18, 6, 1, '#FBF8F1');
      R(x + 3, y + 20, 4, 1, '#FBF8F1');
    };
    if (dragging('milk')) {
      const i0 = o.length;
      carton(dg.x - dg.ox, dg.y - dg.oy);
      lift(i0);
      hand = [dg.x, dg.y];
    } else if (st === 10 && f < 12) {
      R(150, 22, 30, 12, '#FBF8F1');
      R(160, 22, 8, 12, '#6F8EAD');
      R(146, 24, 4, 6, '#FBF8F1');
      R(144, 26, 2, 3, '#6F8EAD');
      R(150, 33, 30, 1, '#E3E0DA');
      R(146, 30, 3, 86 - milkL - 30, MILK);
      R(148, 30, 1, 86 - milkL - 30, '#E9E0D2');
      hand = [182, 28];
    } else carton(187, 52);
    // her arm, reaching up from the bottom edge: a soft outline, sleeve with a cuff, tapered forearm, rounded hand with a thumb
    if (hand) {
      const [hx, hy] = hand,
        ax = Math.min(204, hx + 40),
        ay = 130,
        L = Math.hypot(hx - ax, hy - ay),
        ux = (hx - ax) / L,
        uy = (hy - ay) / L;
      const OL = '#6B5444',
        SLV = '#FBF3E6',
        SLV2 = '#E8DAC4',
        CUF = '#D9C7AB',
        SKN = '#F2CDB0',
        SKN2 = '#E2B394';
      const cuffT = Math.max(0.35, 1 - 26 / L);
      const at = (x, y) => {
        // distance along the arm (0..1) and signed distance across it
        const dx = x - ax,
          dy = y - ay,
          t = (dx * ux + dy * uy) / L,
          d = dx * -uy + dy * ux;
        const hd = Math.hypot(x - hx, y - hy),
          th = Math.hypot(x - (hx - 4 * ux + 4 * uy), y - (hy - 4 * uy - 4 * ux));
        if (hd <= 4.6 || th <= 2) return hd <= 3.6 || th <= 1.2 ? (d > 1.5 && hd > 2 ? SKN2 : SKN) : OL;
        if (t < 0 || t > 1) return hd <= 5.6 || th <= 3 ? OL : null;
        const r = t < cuffT ? 6.5 : 6.5 - ((t - cuffT) / (1 - cuffT)) * 3.4,
          ad = Math.abs(d);
        if (ad > r + 1 && hd > 5.6) return null;
        if (ad > r) return OL;
        if (t < cuffT) return t > cuffT - 0.06 ? CUF : d > r * 0.35 ? SLV2 : SLV;
        return d > r * 0.3 ? SKN2 : SKN;
      };
      const x0 = Math.floor(Math.min(ax, hx) - 9),
        x1 = Math.ceil(Math.max(ax, hx) + 9),
        y0 = Math.floor(Math.min(ay, hy) - 9),
        y1 = Math.min(124, Math.ceil(Math.max(ay, hy) + 9));
      for (let y = Math.max(0, y0); y < y1; y++) {
        let run = null,
          rx = 0;
        for (let x = Math.max(0, x0); x <= Math.min(200, x1); x++) {
          const c = x < 200 ? at(x + 0.5, y + 0.5) : null;
          if (c !== run) {
            if (run) R(rx, y, x - rx, 1, run);
            run = c;
            rx = x;
          }
        }
      }
    }
    return o.concat(late);
  }
  cPoint(e) {
    const ne = e.nativeEvent || e,
      t =
        e.currentTarget && e.currentTarget.getBoundingClientRect
          ? e.currentTarget
          : ne.target && ne.target.closest
            ? ne.target.closest('[data-cscene]')
            : null;
    if (!t) return null;
    const b = t.getBoundingClientRect();
    return {
      x: ((ne.clientX - b.left) / b.width) * 200,
      y: ((ne.clientY - b.top) / b.height) * 124,
      el: t,
      id: ne.pointerId,
    };
  }
  cDown(e) {
    const p = this.cPoint(e),
      st = this.state.cst || 0,
      sg = this.coffeeStages()[st];
    if (!p || !sg.it || (this.state.cf != null && this.state.cf < 12 && sg.anim)) return;
    const [gx, gy, gw, gh] = sg.grab,
      inG = p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh;
    if (!inG) return;
    const ne = e.nativeEvent || e;
    try {
      e.stopPropagation();
      ne.stopPropagation();
      ne.preventDefault();
    } catch (err) {}
    if (sg.it === 'button') {
      this.cAnim(sg.next);
      return;
    }
    try {
      p.el.setPointerCapture(p.id);
    } catch (err) {}
    const w = (p.el.ownerDocument || document).defaultView || window;
    const mv = (ev) => {
      try {
        ev.stopPropagation();
      } catch (err) {}
      this.cMove({ nativeEvent: ev, currentTarget: p.el });
    };
    const up = () => {
      w.removeEventListener('pointermove', mv, true);
      w.removeEventListener('pointerup', up, true);
      w.removeEventListener('pointercancel', up, true);
      this.cUp();
    };
    w.addEventListener('pointermove', mv, true);
    w.addEventListener('pointerup', up, true);
    w.addEventListener('pointercancel', up, true);
    const org = {
      pf: st === 0 ? [35, 55] : [100, 80],
      tamper: [131, 86],
      ice: [0, 0],
      milk: [187, 52],
      shot: [38, 68],
    }[sg.it];
    const x = Math.round(p.x),
      y = Math.round(p.y);
    this.setState({ dg: { it: sg.it, x, y, ox: x - org[0], oy: y - org[1] } });
  }
  cMove(e) {
    if (!this.state.dg) return;
    try {
      e.stopPropagation && e.stopPropagation();
    } catch (err) {}
    const p = this.cPoint(e);
    if (!p) return;
    const x = Math.max(0, Math.min(199, Math.round(p.x))),
      y = Math.max(0, Math.min(123, Math.round(p.y)));
    if (x !== this.state.dg.x || y !== this.state.dg.y) this.setState({ dg: { ...this.state.dg, x, y } });
  }
  cUp() {
    const dg = this.state.dg;
    if (!dg) return;
    const st = this.state.cst || 0,
      sg = this.coffeeStages()[st],
      [tx, ty, tw, th] = sg.tgt;
    const an = { pf: [10, 3], tamper: [0, -2], shot: [6, 6], milk: [6, 15] }[dg.it],
      ax = an ? dg.x - dg.ox + an[0] : dg.x,
      ay = an ? dg.y - dg.oy + an[1] : dg.y;
    const inT = (x, y) => x >= tx && x <= tx + tw && y >= ty && y <= ty + th,
      hit = inT(ax, ay) || inT(dg.x, dg.y);
    this.setState({ dg: null });
    if (!hit) return;
    if (this.coffeeStages()[sg.next].anim) this.cAnim(sg.next);
    else this.setState({ cst: sg.next, cf: 12 });
  }
  cAnim(stage) {
    clearInterval(this.ci);
    this.setState({ cst: stage, cf: 0 });
    const CSG = this.coffeeStages(),
      n = CSG[stage].frames || 14;
    this.ci = setInterval(() => {
      const f = (this.state.cf || 0) + 1;
      if (f >= n) {
        clearInterval(this.ci);
        if (CSG[stage + 1] && CSG[stage + 1].anim) this.cAnim(stage + 1);
        else this.setState({ cst: stage + 1, cf: 12 });
      } else this.setState({ cf: f });
    }, 130);
  }
  renderVals() {
    const R = this.R,
      S = this.S,
      st = this.state,
      sp = st.spot;
    const B = '';
    const bk = [
      [
        'The Hunger Games',
        'Suzanne Collins',
        5,
        B + '/media/3e83e5f83e3d.webp',
        'Read it in two days the first time. Katniss volunteering for Prim still gets me.',
        'https://www.goodreads.com/book/show/2767052-the-hunger-games',
      ],
      [
        'Legend',
        'Marie Lu',
        4,
        B + '/media/12377ea02277.webp',
        'The chapters switch between Day and June, and every time I wanted to skip ahead to the other one.',
        'https://www.goodreads.com/book/show/29863662-legend',
      ],
      [
        'Outliers',
        'Malcolm Gladwell',
        4,
        B + '/media/31a2d777c149.webp',
        'Everyone quotes the 10,000 hours part. I liked the bit about hockey players and birth months more.',
        'https://www.goodreads.com/book/show/3228917-outliers',
      ],
      [
        'Pride and Prejudice',
        'Jane Austen',
        5,
        B + '/media/3bf352cdf15e.webp',
        'Took a few chapters to get used to the writing, then I couldn’t put it down. Mr. Collins is the funniest person in it.',
        'https://www.goodreads.com/search?q=pride+and+prejudice',
      ],
      [
        'Pachinko',
        'Min Jin Lee',
        5,
        B + '/media/1cd5eedf1cf1.webp',
        'Four generations of one Korean family in Japan. It’s long and slow and I liked that it took its time.',
        'https://www.goodreads.com/book/show/34051011-pachinko',
      ],
    ];
    // spine colours for my books [bg, text, width, height, font size]
    const SPINE = [
      ['#1E1B18', '#E0B84A', 40, 206, 11.5, B + '/media/93b1a6023260.webp'],
      ['#B9B6AE', '#2A2622', 38, 198, 15, B + '/media/56037829882f.webp'],
      ['#B3262A', '#FFFFFF', 42, 194, 14, ''],
      ['#1F2A24', '#E0B84A', 44, 206, 12, B + '/media/4f316142ff7d.webp'],
      ['#C8423A', '#F3EEDF', 42, 202, 15, B + '/media/a799a446d495.webp'],
    ];
    this._spine = SPINE;
    const SH =
      this._shelf ||
      (this._shelf = (() => {
        let seed = 7;
        const rnd = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        const pal = [
          '#C9A04A',
          '#3F6B6B',
          '#B5562E',
          '#6F7346',
          '#E6DCC6',
          '#6B4A33',
          '#4D5A63',
          '#9C7A5B',
          '#2E2B28',
          '#A9623F',
          '#7C8C7A',
          '#D4C3A0',
        ];
        const dummy = (maxH) => {
          const h = Math.round(maxH * (0.72 + rnd() * 0.26)),
            w = Math.round(22 + rnd() * 24);
          return {
            dummy: true,
            flat: false,
            real: false,
            w,
            h,
            bg: pal[Math.floor(rnd() * pal.length)],
            band: rnd() < 0.5 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.18)',
            b1: Math.round(10 + rnd() * 14),
            b2: Math.round(10 + rnd() * 20),
            bh: Math.round(3 + rnd() * 4),
          };
        };
        const K0 = { dummy: false, flat: false, real: false, pic: false, bookend: false, ml: 0, mr: 0 };
        const pic = (id, w, h, ml, mr, ir) =>
          Object.assign({}, K0, { pic: true, src: B + id, w, h, ml, mr, ir: ir || 'pixelated' });
        const ob = (kind, ml, mr) => Object.assign({}, K0, { [kind]: true, ml, mr });
        const books = (n, maxH) => Array.from({ length: n }, () => Object.assign({}, K0, dummy(maxH)));
        const top = [pic('/media/4f52466851c9.webp', 67, 112, 0, 40)].concat(books(6, 166), [
          pic('/media/8237bd9ffe42.webp', 104, 78, 40, 0),
        ]);
        const real = bk.map((b, k) =>
          Object.assign({}, K0, {
            real: true,
            k,
            name: b[0],
            author: b[1],
            label: 'Pull out ' + b[0] + ' by ' + b[1],
            bg: SPINE[k][5] ? SPINE[k][0] + ' center / 100% 100% no-repeat url(' + SPINE[k][5] + ')' : SPINE[k][0],
            txt: !SPINE[k][5],
            fg: SPINE[k][1],
            w: SPINE[k][2],
            h: SPINE[k][3],
            fs: SPINE[k][4],
          }),
        );
        const mid = [pic('/media/d97c0e64244e.webp', 105, 112, 0, 44)].concat(real, [ob('bookend', 2, 0)]);
        const bot = [ob('flat', 0, 36)].concat(books(5, 166), [
          pic('/media/f5ca66f23e43.webp', 100, 102, 30, 0, 'auto'),
        ]);
        return { top, mid, bot };
      })());
    const al = [
      [
        'Eternal Sunshine',
        'Ariana Grande',
        B + '/media/5ff4894ec2f8.webp',
        'https://open.spotify.com/album/5EYKrEDnKhhcNxGedaRQeK',
        "we can't be friends (wait for your love)",
        '/media/86246a35e609.mp4',
      ],
      [
        'Memories',
        'Conan Gray',
        B + '/media/32fb197f1086.webp',
        'https://open.spotify.com/album/5hIOd0FvjlgG4uLjXHkFWI',
        'Memories',
        '/media/75fae3170184.mp4',
      ],
      [
        'you seem pretty sad for a girl so in love',
        'Olivia Rodrigo',
        B + '/media/41cc2364008b.webp',
        'https://open.spotify.com/search/olivia%20rodrigo%20you%20seem%20pretty%20sad%20for%20a%20girl%20so%20in%20love',
        'drop dead',
        '/media/1ca415febcb8.mp4',
      ],
      [
        'SWAG',
        'Justin Bieber',
        B + '/media/5a7d14b565f8.webp',
        'https://open.spotify.com/search/justin%20bieber%20swag',
        'DAISIES',
        '/media/ce4c9d7482fb.mp4',
      ],
      [
        'Red',
        'Taylor Swift',
        B + '/media/6b8fa59371d7.webp',
        'https://open.spotify.com/album/1KVKqWeRuXsJDLTW0VuD29',
        'All Too Well',
        '/media/7795a8c320e2.mp4',
      ],
    ];
    const tvs = [
      [
        'Hospital Playlist',
        'Series · 2020–2021',
        'Series',
        B + '/media/7457890b93a7.webp',
        'Five doctors who’ve been friends since med school and play in a band together. Not much happens for whole episodes and I love it.',
        'https://www.imdb.com/title/tt11769304/',
        '/media/9f78a31b5bd5.mp4',
      ],
      [
        'Gilmore Girls',
        'Series · 2000–2007',
        'Series',
        B + '/media/33b21b44ab7a.webp',
        'My comfort rewatch. They talk so fast I still catch new jokes.',
        'https://www.imdb.com/title/tt0238784/',
        '/media/4e30a29d0dc9.mp4',
      ],
      [
        'Flipped',
        'Film · 2010',
        'Film',
        B + '/media/4de44620d405.webp',
        'Told from his side and then hers. The sycamore tree scenes are my favourite.',
        'https://www.imdb.com/title/tt0817177/',
        '/media/00c9e5a6d2f3.mp4',
      ],
      [
        'The Edge of Seventeen',
        'Film · 2016',
        'Film',
        B + '/media/5c93d31792ec.webp',
        'Nadine is a mess and very funny. Her scenes with her teacher are the best part.',
        'https://www.imdb.com/title/tt1878870/',
        '/media/90e57895130c.mp4',
      ],
      [
        'The Hunger Games: Catching Fire',
        'Film · 2013',
        'Film',
        B + '/media/aaf61d8f48ab.webp',
        'My favourite of the films. The arena that works like a clock is such a good idea.',
        'https://www.imdb.com/title/tt1951264/',
        '/media/ceab0cdb1f74.mp4',
      ],
    ];
    // what's in the fridge: [name, brand or detail, note, drawing]
    const fd = [
      [
        'Pink coconut water',
        'Harmless Harvest, with pulp',
        'It turns pink on its own. Nothing is added, which I still find very cool.',
        'bottle',
      ],
      [
        '2% lactose-free milk',
        'Trader Joe’s organic',
        'For the iced latte. There is always a spare carton behind this one.',
        'carton',
      ],
      [
        'Chobani Greek yogurt',
        'Nonfat plain, the big tub',
        'Breakfast most days, with whatever fruit is around.',
        'cups',
      ],
      ['Kimchi', 'bibigo napa cabbage', 'Kimchi fried rice is never more than ten minutes away.', 'jar'],
      ['Chili crisp', 'Lao Gan Ma', 'I put it on eggs, noodles, rice and most other things.', 'crisp'],
      [
        'Dark chocolate bark',
        'Trader Joe’s, with almond, pretzel & sea salt',
        'One piece after dinner, sometimes three.',
        'bar',
      ],
      [
        'Lay’s sour cream & onion',
        'Kept in the fridge on purpose',
        'I think chips are better cold, and most people get it once they try it.',
        'chips',
      ],
    ];
    const pk = st.pick,
      pickF = (i) => () => this.setState({ pick: i });
    const book = bk[pk % bk.length],
      album = al[st.rec == null ? 0 : st.rec],
      show = tvs[pk % tvs.length],
      food = fd[pk % fd.length];
    const sn = st.seen || {};
    let camera = 'translate(0px, 0px) scale(1)';
    if (st.zoom && sp) {
      const s = this.spots[sp],
        z = s.z,
        W = 1280,
        H = 760;
      const tx = Math.min(0, Math.max(W - W * z, W / 2 - s.fx * S * z)),
        ty = Math.min(0, Math.max(H - H * z, H / 2 - s.fy * S * z));
      camera = 'translate(' + tx + 'px, ' + ty + 'px) scale(' + z + ')';
    }
    const objs = this.objDefs.map((o) => ({
      name: o.name,
      label: o.label,
      z: o.z,
      tagT: o.tagT,
      go: () => {
        if (!this.state.walked) this.setState({ walked: true });
        const s = this.spots[o.key];
        this.walkTo(s.x, s.y, o.key);
      },
      l: o.l,
      t: o.t,
      w: o.w,
      h: o.h,
      rects: o.rects,
    }));
    const CST = [
      'Drag the portafilter to the grinder',
      'Tamp the grounds',
      'Lock the portafilter into the machine',
      'Press brew to pull the shot',
      'Scoop ice into the glass',
      'Pour in the milk',
      'Add the espresso on top',
      'Stir it with a straw',
    ];
    const CSI = [0, 2, 4, 5, 7, 9, 11, 13],
      CSG = this.coffeeStages(),
      cst = st.cst || 0,
      cf = st.cf == null ? 12 : st.cf,
      csg = CSG[cst];
    const ui = st.ui && sp,
      spo = sp ? this.spots[sp] : null;
    const ds = [
      [
        'Curry chicken noodles',
        'Curry so thick it’s almost a stew, over yellow noodles',
        'Chicken, potato and tau pok that soaks up all the curry. It’s the first thing I want when I’m back home.',
        'Best at: a hawker centre in Singapore',
      ],
      [
        'Soondubu jjigae',
        'Spicy soft tofu stew, bubbling in a clay pot',
        'I crack the egg in right away so it cooks in the stew. Best when it’s cold out.',
        'Best at: Koreatown, LA',
      ],
      [
        'Moules marinières',
        'French mussels steamed in white wine',
        'The broth is the best part, so there has to be bread.',
        'Best at: a bistro with good bread',
      ],
      [
        'Tacos',
        'Carne asada with onion, cilantro and lime',
        'Cheap, quick, and there’s a good one close by almost anywhere in LA.',
        'Best at: a taco truck in LA, late at night',
      ],
    ];
    const dish = ds[pk % 4];
    return {
      bg: this.bg,
      objs,
      camera,
      canWalk: !st.zoom,
      showDoor: !st.zoom,
      exit: () => this.exitRoom(),
      bubble: !st.zoom && !st.walked && !st.out,
      hBooks: sn.books ? 0 : 1,
      hTv: sn.tv ? 0 : 1,
      hKitchen: sn.kitchen ? 0 : 1,
      hDine: sn.dine ? 0 : 1,
      hRecords: sn.records ? 0 : 1,
      hCoffee: sn.coffee ? 0 : 1,
      floorClick: (e) => {
        if (!this.state.walked) this.setState({ walked: true });
        const ne = e.nativeEvent || e;
        const x = Math.max(24, Math.min(296, Math.round(ne.offsetX / S) + 20)),
          y = Math.max(56, Math.min(180, Math.round(ne.offsetY / S) + 46));
        this.walkTo(x, y, null);
      },
      avatar: st.sit
        ? spo && spo.pose === 'front'
          ? this.sitFront
          : this.sitBack
        : this.frames[st.walking ? st.frame : 0],
      avL: st.x * S - 30,
      avT: st.y * S - 85,
      avZ: st.sit && spo && spo.az ? spo.az : st.y,
      face: st.face,
      avOp: (st.zoom && !st.sit) || st.out ? 0 : 1,
      avTrans: 'left ' + st.dur + 's linear, top ' + st.dur + 's linear, opacity .4s',
      hint: st.zoom ? '' : 'Click the floor to walk around',
      dim: ui ? 0.72 : 0,
      showBack: !!st.zoom,
      back: () => {
        clearTimeout(this.t2);
        this.recAudio(false);
        const up = spo && spo.up;
        this.setState({
          ui: false,
          zoom: false,
          spot: null,
          sit: false,
          playing: false,
          arm: 0,
          x: up ? up[0] : st.x,
          y: up ? up[1] : st.sit ? st.y + 14 : st.y,
          dur: 0.3,
        });
      },
      uiBooks: ui && sp === 'books',
      uiRecords: ui && sp === 'records',
      uiTv: ui && sp === 'tv',
      uiKitchen: ui && sp === 'kitchen',
      uiCoffee: ui && sp === 'coffee',
      uiDine: !!(ui && sp.indexOf('dine') === 0),
      dish: { name: dish[0], sub: dish[1], note: dish[2], where: dish[3] },
      dishNo: (pk % 4) + 1,
      d0name: ds[0][0],
      d1name: ds[1][0],
      d2name: ds[2][0],
      d3name: ds[3][0],
      pickD0: pickF(0),
      pickD1: pickF(1),
      pickD2: pickF(2),
      pickD3: pickF(3),
      d0s: pk === 0 ? 1.06 : 1,
      d1s: pk === 1 ? 1.06 : 1,
      d2s: pk === 2 ? 1.06 : 1,
      d3s: pk === 3 ? 1.06 : 1,
      d0ring: pk === 0 ? '3px solid rgba(251,248,241,.8)' : 'none',
      d1ring: pk === 1 ? '3px solid rgba(251,248,241,.8)' : 'none',
      d2ring: pk === 2 ? '3px solid rgba(251,248,241,.8)' : 'none',
      d3ring: pk === 3 ? '3px solid rgba(251,248,241,.8)' : 'none',
      cpx:
        ui && sp === 'coffee'
          ? this.coffeeScene(cst, cf, st.dg).map((r) => ({
              l: r[0] * 4,
              t: r[1] * 4,
              w: r[2] * 4,
              h: r[3] * 4,
              c: r[4],
            }))
          : [],
      cSay: csg.say,
      cCursor: st.dg ? 'grabbing' : csg.it && !csg.anim ? 'grab' : 'default',
      cHintOn: !!(csg.it && !st.dg),
      cHint: csg.grab
        ? { l: (csg.grab[0] + csg.grab[2] / 2) * 4 - 22, t: (csg.grab[1] + csg.grab[3] / 2) * 4 - 22 }
        : { l: 0, t: 0 },
      cTgtOn: !!(st.dg && csg.tgt),
      cTgt: csg.tgt
        ? { l: csg.tgt[0] * 4, t: csg.tgt[1] * 4, w: csg.tgt[2] * 4, h: csg.tgt[3] * 4 }
        : { l: 0, t: 0, w: 0, h: 0 },
      cSteps: CST.map((l, i) => {
        const k = CSI[i],
          dn = cst > k + (CSG[k + 1] && CSG[k + 1].anim ? 1 : 0),
          now = !dn && (cst === k || cst === k + 1);
        return {
          label: l,
          mark: dn ? '✓' : now ? '●' : '',
          col: dn || now ? '#1C1A17' : '#9A948A',
          fw: now ? 600 : 400,
        };
      }),
      cDown: (e) => this.cDown(e),
      cMove: (e) => this.cMove(e),
      cUp: (e) => this.cUp(e),
      cReset: () => {
        clearInterval(this.ci);
        this.setState({ cst: 0, cf: 12, dg: null });
      },
      cResetLabel: cst >= 14 ? 'Make another' : 'Start over',
      bookItems: bk.map((b, i) => ({
        name: b[0],
        img: b[3],
        up: i === pk ? -28 : 0,
        shadow: i === pk ? '0 24px 40px rgba(0,0,0,.6)' : '0 8px 16px rgba(0,0,0,.45)',
        pick: pickF(i),
      })),
      book: (() => {
        const b = bk[st.bookSel == null ? 0 : st.bookSel],
          sp = SPINE[st.bookSel == null ? 0 : st.bookSel];
        return {
          name: b[0],
          sub: b[1],
          stars: '★'.repeat(b[2]) + '☆'.repeat(5 - b[2]),
          note: b[4],
          url: b[5],
          img: b[3],
          bg: sp[0],
        };
      })(),
      bookClose: () => this.closeBook(),
      fly: (() => {
        const f = st.fly;
        if (!f)
          return {
            on: false,
            w: 0,
            h: 0,
            tf: 'none',
            dim: 0,
            dur: 0.6,
            bg: '',
            fg: '',
            txt: false,
            fs: 12,
            name: '',
            author: '',
            cw: 0,
            cbg: '',
            img: '',
          };
        const b = bk[f.k],
          sp = SPINE[f.k],
          S = 1.3,
          cw = Math.round(f.h * 0.66),
          cx = 640,
          cy = 400;
        const X1 = cx - f.w / 2,
          Y1 = cy - f.h / 2,
          X2 = cx - f.w / 2 - (S * cw) / 2;
        const tf =
          f.stage === 0
            ? 'translate(' + f.x0 + 'px,' + f.y0 + 'px) scale(1) rotateY(0deg)'
            : f.stage === 3
              ? 'translate(' + f.x0 + 'px,' + (f.y0 - 6) + 'px) scale(1.08) rotateY(0deg)'
              : f.stage === 1
                ? 'translate(' + X1 + 'px,' + Y1 + 'px) scale(' + S + ') rotateY(0deg)'
                : 'translate(' + X2 + 'px,' + Y1 + 'px) scale(' + S + ') rotateY(-90deg)';
        return {
          on: true,
          w: f.w,
          h: f.h,
          tf,
          dim: f.stage === 0 || f.stage === 3 ? 0 : 1,
          dur: f.stage === 2 ? 0.75 : f.stage === 0 ? 0.38 : f.stage === 3 ? 0.3 : 0.55,
          bg: sp[5] ? sp[0] + ' center / 100% 100% no-repeat url(' + sp[5] + ')' : sp[0],
          fg: sp[1],
          txt: !sp[5],
          fs: sp[4],
          name: b[0],
          author: b[1],
          cw,
          cbg: sp[0],
          img: b[3],
        };
      })(),
      shelfNote: 'Hover a spine, click to take it off the shelf',
      shelfTop: SH.top,
      shelfBot: SH.bot,
      shelfMid: SH.mid.map((d) => {
        if (!d.real) return d;
        const k = d.k,
          lifted = false,
          open = st.bookSel === k;
        return Object.assign({}, d, {
          tf: 'none',
          op: open ? 0 : 1,
          z: 2,
          shadow: lifted ? '0 26px 30px rgba(0,0,0,.55)' : '0 2px 3px rgba(0,0,0,.3)',
          pick: (e) => this.openBook(k, e),
        });
      }),
      albumItems: al.map((a, i) => ({
        name: a[0],
        img: a[2],
        up: i === pk ? -6 : 0,
        ring: i === pk ? '2px solid #F5F1EA' : 'none',
        pick: () => {
          this.recAudio(false);
          this.setState({ pick: i, playing: false, arm: 0 });
        },
      })),
      rackParts: (() => {
        const t = (40 * Math.PI) / 180,
          p = (17 * Math.PI) / 180,
          L = (20 * Math.PI) / 180,
          sL = Math.sin(L),
          cL = Math.cos(L);
        const HW = 62,
          r = 15,
          H = 150,
          GAP = 118,
          M = 6,
          S = 168,
          PULL = 150,
          SINK = 60,
          f = (v) => v.toFixed(1);
        const raw = (x, y, z) => {
          const y2 = y * cL,
            z2 = z + y * sL;
          const x1 = x * Math.cos(t) + z2 * Math.sin(t),
            z1 = -x * Math.sin(t) + z2 * Math.cos(t);
          return [x1, -(y2 * Math.cos(p) + z1 * Math.sin(p))];
        };
        // build each side as explicit polyline
        const seg = (x, dir) => {
          const P = [];
          const ks = [...Array(M).keys()];
          if (dir < 0) ks.reverse();
          ks.forEach((k, n) => {
            const zk = k * GAP,
              s1 = dir;
            const legA = zk - s1 * r,
              legB = zk + s1 * r;
            if (n > 0)
              for (let q = 0; q <= 6; q++) {
                const a = (q * Math.PI) / 12;
                P.push([x, r - r * Math.cos(a), legA - s1 * r + s1 * r * Math.sin(a)]);
              }
            else P.push([x, 0, legA]);
            P.push([x, H - r, legA]);
            for (let q = 1; q < 12; q++) {
              const a = (q * Math.PI) / 12;
              P.push([x, H - r + r * Math.sin(a), zk - s1 * r * Math.cos(a)]);
            }
            P.push([x, H - r, legB]);
            if (n < M - 1)
              for (let q = 0; q <= 6; q++) {
                const a = (q * Math.PI) / 12;
                P.push([x, r - r * Math.sin(a), legB + s1 * r - s1 * r * Math.cos(a)]);
              }
            else P.push([x, 0, legB]);
          });
          return P;
        };
        const left = seg(-HW, 1),
          right = seg(HW, -1);
        const zEnd = (M - 1) * GAP + r,
          zFront = -r;
        const pts = [...left];
        for (let q = 1; q < 10; q++) {
          const u = q / 10;
          pts.push([-HW + 2 * HW * u, 0, zEnd + 10 * Math.sin(u * Math.PI)]);
        }
        pts.push(...right);
        for (let q = 1; q < 10; q++) {
          const u = q / 10;
          pts.push([HW - 2 * HW * u, 22 * Math.sin(u * Math.PI), zFront - 14 * Math.sin(u * Math.PI)]);
        }
        pts.push(left[0]);
        const recZ = (i) => (i + 0.5) * GAP;
        const bucket = (q) => {
          let b = 0;
          for (let i = 0; i < al.length; i++) if (recZ(i) < q[2]) b++;
          return b;
        };
        const recs = al.map((a, i) => {
          const z = recZ(i);
          return { o: raw(-S / 2, S + 3, z), xr: raw(S / 2, S + 3, z), dn: raw(-S / 2, 3, z) };
        });
        const all = pts
          .map((q) => raw(q[0], q[1], q[2]))
          .concat(...recs.map((R) => [R.o, R.xr, R.dn, [R.xr[0] + R.dn[0] - R.o[0], R.xr[1] + R.dn[1] - R.o[1]]]));
        const minX = Math.min(...all.map((q) => q[0])),
          maxX = Math.max(...all.map((q) => q[0])),
          minY = Math.min(...all.map((q) => q[1])),
          maxY = Math.max(...all.map((q) => q[1]));
        const ox = (540 - (maxX - minX)) / 2 - minX,
          oy = 430 - 26 - maxY;
        const sc = (q) => [q[0] + ox, q[1] + oy];
        const parts = [];
        let run = [],
          rb = bucket(pts[0]);
        const flush = () => {
          if (run.length > 1) {
            const d =
              'M' +
              run
                .map((q) => {
                  const v = sc(raw(q[0], q[1], q[2]));
                  return f(v[0]) + ' ' + f(v[1]);
                })
                .join(' L');
            const P = (c, w, t, o) =>
              '<path d="' +
              d +
              '" fill="none" stroke="' +
              c +
              '" stroke-width="' +
              w +
              '" stroke-linecap="round" stroke-linejoin="round"' +
              (t ? ' transform="translate(' + t + ')"' : '') +
              (o ? ' opacity="' + o + '"' : '') +
              '/>';
            const svg =
              '<svg xmlns="http://www.w3.org/2000/svg" width="540" height="430" viewBox="0 0 540 430">' +
              P('#4E555C', 10) +
              P('#9AA1A8', 8) +
              P('#D5DADF', 5, '-.8 -.8') +
              P('#FFFFFF', 1.8, '-1.6 -1.8', '.9') +
              '</svg>';
            parts.push({
              tube: true,
              rec: false,
              src: 'data:image/svg+xml,' + encodeURIComponent(svg),
              z: 1000 - 20 * rb,
            });
          }
        };
        pts.forEach((q) => {
          const b = bucket(q);
          if (b !== rb) {
            run.push(q);
            flush();
            run = [q];
            rb = b;
          } else run.push(q);
        });
        flush();
        let tip = { on: false, x: 0, y: 0, name: '', artist: '' };
        al.forEach((a, i) => {
          const R = recs[i],
            o = sc(R.o),
            xr = sc(R.xr),
            dn = sc(R.dn);
          const lifted = i === st.lift;
          const ul = Math.hypot(o[0] - dn[0], o[1] - dn[1]),
            ux = (o[0] - dn[0]) / ul,
            uy = (o[1] - dn[1]) / ul;
          // lifted: pulled straight up out of its slot and left hovering there while it plays (the rack sinks while it is pulled)
          const dx = lifted ? ux * PULL : 0,
            dy = lifted ? uy * PULL : 0;
          const tf =
            'matrix(' +
            [
              (xr[0] - o[0]) / 100,
              (xr[1] - o[1]) / 100,
              (dn[0] - o[0]) / 100,
              (dn[1] - o[1]) / 100,
              o[0] + dx,
              o[1] + dy,
            ]
              .map(f)
              .join(',') +
            ')';
          parts.push({
            tube: false,
            rec: true,
            img: a[2],
            tf,
            op: 1,
            pe: 'auto',
            z: lifted ? 2000 : 1000 - 20 * i - 10,
            label: (lifted ? 'Put back ' : 'Play ') + a[0] + ' by ' + a[1],
            pick: () => this.pickRecord(i),
            enter: () => this.setState({ hov: i }),
            leave: () => {
              if (this.state.hov === i) this.setState({ hov: null });
            },
          });
          if (st.hov === i) {
            const cx = (o[0] + xr[0]) / 2 + dx + (lifted ? 0 : 3),
              cy = Math.min(o[1], xr[1]) + dy + (lifted ? 0 : -22) - 12;
            tip = { on: true, x: f(cx), y: f(cy), name: a[0], artist: a[1] };
          }
        });
        this._tip = tip;
        return parts;
      })(),
      rackTip: this._tip,
      rackSink: 0,
      discOp: st.disc ? 1 : 0,
      rackNote:
        st.rec == null ? 'Hover a record, click to put it on' : 'On the turntable: ' + album[0] + ' · ' + album[1],
      hasRec: st.rec != null,
      noRec: st.rec == null,
      album: { name: album[0], sub: album[1], img: album[2], url: album[3], song: album[4], audio: album[5] || '' },
      recHasAudio: st.rec != null && !!album[5],
      armRot: st.arm || 0,
      armTrans: st.armDrag ? 'none' : 'transform .5s cubic-bezier(.3,.7,.3,1)',
      recStatus: st.playing ? (album[5] ? 'Now playing' : 'Spinning') : 'Press play, or drag the arm onto the record',
      armLabel: st.playing ? '❚❚ Pause the song' : '▶ Click to play the song',
      armDown: (e) => this.armDown(e),
      armToggle: () => this.armSet(!st.playing),
      show: {
        name: show[0],
        sub: show[1],
        kind: show[2],
        img: show[3],
        note: show[4],
        url: show[5],
        trailer: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(show[0] + ' official trailer'),
        clip: show[6] || '',
        hasClip: !!show[6],
      },
      chNo: (pk % tvs.length) + 1,
      tvAll: tvs.map((t, i) => ({
        name: t[0],
        img: t[3],
        pick: () => {
          this.setState({ pick: i });
          this.tryClip();
        },
        watching: false,
        ring: i === pk % tvs.length ? '3px solid #FFFFFF' : 'none',
      })),
      chPrev: () => {
        this.setState({ pick: (pk + tvs.length - 1) % tvs.length });
        this.tryClip();
      },
      chNext: () => {
        this.setState({ pick: (pk + 1) % tvs.length });
        this.tryClip();
      },
      sndLabel: st.snd ? 'Mute' : 'Sound on',
      snd: !!st.snd,
      sndOff: !st.snd,
      toggleSnd: () => {
        const v = this.tvVid();
        if (!v) return;
        if (v.muted) {
          v.muted = false;
          v.play().catch(() => {});
          this.setState({ snd: true });
        } else {
          v.muted = true;
          this.setState({ snd: false });
        }
      },
      fridge: fd.map((f, i) => ({ name: f[0], kind: f[3], sel: i === pk % fd.length, pick: pickF(i) })),
      food: { name: food[0], sub: food[1], note: food[2] },
    };
  }

  render() {
    const v = this.renderVals();
    const {
      album,
      armDown,
      armLabel,
      armRot,
      armToggle,
      armTrans,
      avL,
      avOp,
      avT,
      avTrans,
      avZ,
      avatar,
      back,
      bg,
      bookClose,
      bubble,
      cCursor,
      cDown,
      cHint,
      cHintOn,
      cMove,
      cReset,
      cResetLabel,
      cSay,
      cSteps,
      cTgt,
      cTgtOn,
      cUp,
      camera,
      canWalk,
      chNext,
      chPrev,
      cpx,
      d0name,
      d0ring,
      d0s,
      d1name,
      d1ring,
      d1s,
      d2name,
      d2ring,
      d2s,
      d3name,
      d3ring,
      d3s,
      dim,
      discOp,
      dish,
      dishNo,
      exit,
      face,
      floorClick,
      fly,
      food,
      fridge,
      hBooks,
      hCoffee,
      hDine,
      hKitchen,
      hRecords,
      hTv,
      hasRec,
      noRec,
      objs,
      pickD0,
      pickD1,
      pickD2,
      pickD3,
      rackNote,
      rackParts,
      rackSink,
      rackTip,
      recHasAudio,
      recStatus,
      shelfBot,
      shelfMid,
      shelfNote,
      shelfTop,
      show,
      showBack,
      showDoor,
      snd,
      sndLabel,
      sndOff,
      toggleSnd,
      tvAll,
      uiBooks,
      uiCoffee,
      uiDine,
      uiKitchen,
      uiRecords,
      uiTv,
    } = v;
    return (
      <div
        style={{
          width: '1280px',
          height: '820px',
          background: '#1F1C1A',
          color: '#F3EDE4',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{ position: 'absolute', left: '0', top: '30px', width: '1280px', height: '760px', overflow: 'hidden' }}
        >
          <div
            style={{
              position: 'absolute',
              left: '0',
              top: '0',
              width: '1280px',
              height: '760px',
              transformOrigin: '0 0',
              transform: camera,
              transition: 'transform 0.9s cubic-bezier(.6,0,.3,1)',
            }}
          >
            {bg.map((r, rIndex) => (
              <div
                key={rIndex}
                style={{
                  position: 'absolute',
                  left: `${r.l}px`,
                  top: `${r.t}px`,
                  width: `${r.w}px`,
                  height: `${r.h}px`,
                  background: r.c,
                }}
              />
            ))}{' '}
            {canWalk && (
              <div
                onClick={floorClick}
                style={{
                  position: 'absolute',
                  left: '80px',
                  top: '184px',
                  width: '1120px',
                  height: '544px',
                  cursor: 'pointer',
                  zIndex: '1',
                }}
              />
            )}{' '}
            {showDoor && <RoomHints v={v} />}{' '}
            {objs.map((o, oIndex) => (
              <button
                key={oIndex}
                className="obj"
                onClick={o.go}
                aria-label={o.label}
                style={{ left: `${o.l}px`, top: `${o.t}px`, width: `${o.w}px`, height: `${o.h}px`, zIndex: o.z }}
              >
                <div className="lift" style={{ position: 'absolute', inset: '0' }}>
                  {o.rects.map((r, rIndex) => (
                    <div
                      key={rIndex}
                      style={{
                        position: 'absolute',
                        left: `${r.l}px`,
                        top: `${r.t}px`,
                        width: `${r.w}px`,
                        height: `${r.h}px`,
                        background: r.c,
                        borderRadius: `${r.br}px`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'Newsreader, serif',
                        fontStyle: 'italic',
                        fontSize: '17px',
                        letterSpacing: '.04em',
                        color: '#F4EBDD',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {r.tx}
                    </div>
                  ))}
                </div>
                <span
                  className="tag"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: `${o.tagT}px`,
                    whiteSpace: 'nowrap',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    color: '#F4F1EA',
                    background: 'rgba(46,38,32,.90)',
                    borderRadius: '999px',
                    padding: '7px 14px',
                    boxShadow: '0 6px 16px rgba(0,0,0,.25)',
                  }}
                >
                  {o.name}
                </span>
              </button>
            ))}{' '}
            {showDoor && (
              <button
                className="obj"
                onClick={exit}
                aria-label="Walk out the door to the home page"
                style={{ left: '572px', top: '676px', width: '136px', height: '84px', zIndex: '190' }}
              >
                <span
                  className="exitlight"
                  style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    width: '136px',
                    height: '84px',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '-24px',
                      width: '184px',
                      top: '-18px',
                      height: '22px',
                      background: 'rgba(255,240,205,.14)',
                    }}
                  />{' '}
                  <span
                    style={{
                      position: 'absolute',
                      left: '-10px',
                      width: '156px',
                      top: '4px',
                      height: '22px',
                      background: 'rgba(255,240,205,.24)',
                    }}
                  />{' '}
                  <span
                    style={{
                      position: 'absolute',
                      left: '2px',
                      width: '132px',
                      top: '26px',
                      height: '22px',
                      background: 'rgba(255,240,205,.36)',
                    }}
                  />{' '}
                  <span
                    style={{
                      position: 'absolute',
                      left: '12px',
                      width: '112px',
                      top: '48px',
                      height: '22px',
                      background: 'rgba(255,242,210,.5)',
                    }}
                  />
                </span>{' '}
                <span
                  className="tag intro"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '-42px',
                    whiteSpace: 'nowrap',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    color: '#F4F1EA',
                    background: 'rgba(46,38,32,.90)',
                    borderRadius: '999px',
                    padding: '7px 14px',
                    boxShadow: '0 6px 16px rgba(0,0,0,.25)',
                  }}
                >
                  Door · back to home
                </span>
              </button>
            )}{' '}
            <a
              data-exit="1"
              href="/"
              tabIndex="-1"
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
                opacity: '0',
                pointerEvents: 'none',
              }}
            >
              Home
            </a>
            <Avatar v={v} />
            <div
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '1280px',
                height: '760px',
                zIndex: '500',
                pointerEvents: 'none',
                background:
                  'radial-gradient(ellipse 60% 50% at 30% 20%, rgba(255,226,200,.12), transparent 70%), radial-gradient(ellipse 75% 70% at 50% 50%, transparent 62%, rgba(31,28,26,.40))',
              }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: '0',
              pointerEvents: 'none',
              background: `rgba(24,20,18,${dim})`,
              transition: 'background .5s',
            }}
          />
          {showBack && (
            <button
              aria-label="Back to the room"
              onClick={back}
              style={{
                position: 'absolute',
                left: uiTv ? '28px' : '32px',
                top: '24px',
                zIndex: '20',
                minHeight: '44px',
                padding: '0 20px',
                border: 'none',
                borderRadius: '999px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                background: '#FAFAF8',
                color: '#121316',
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(0,0,0,.35)',
              }}
            >
              {uiTv ? '← Back' : '← Back to the room'}
            </button>
          )}{' '}
          <Bookshelf v={v} /> <RecordPlayer v={v} /> <TvScene v={v} /> <Kitchen v={v} /> <DiningTable v={v} />{' '}
          <CoffeeBar v={v} />
        </div>
      </div>
    );
  }
}
