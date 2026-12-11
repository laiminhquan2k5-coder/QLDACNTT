// Writes one draw.io use case spec per function group, in the format of gen.mjs, with one use case per SRS section.
// Use cases stand in one column right of the actor: a line reaches the column only at its own ellipse, so no line crosses another.
const fs = require('fs');
const path = require('path');
const layout = require('./spec/srs_sections.cjs');
const outDir = process.argv[2];
const W = 250, H = 64, GAP = 22, MARGIN = 110, OFFSET = 300;

function column(titles) {
  const height = titles.length * (H + GAP) - GAP;
  return titles.map((label, i) => ({ id: `u${i + 1}`, label, x: OFFSET, y: Math.round(i * (H + GAP) - height / 2), w: W, h: H }));
}

function sectionTitles(group) {
  return layout[group.key].sections.map(s => s.title ?? group.funcs.find(f => f.key === s.keys[0]).title);
}

function spec(group) {
  const raw = column(sectionTitles(group));
  const left = Math.min(...raw.map(u => u.x)) - MARGIN, top = Math.min(...raw.map(u => u.y)) - 60;
  const dx = 90, dy = -top;
  const usecases = raw.map(u => ({ ...u, x: u.x + dx, y: u.y + dy }));
  // The actor's centre is the origin, the umlActor shape is 30x60.
  const actors = [{ id: 'a', label: group.diagram.actor, x: dx - 15, y: dy - 30 }];
  const boundaryX = left + dx;
  return {
    kind: 'useCase',
    leftEntry: true,
    title: layout[group.key].diagramTitle ?? group.diagram.title,
    boundary: { x: boundaryX, y: 0, w: Math.max(...usecases.map(u => u.x + u.w)) + MARGIN - boundaryX, h: Math.max(...usecases.map(u => u.y + u.h)) + 25 },
    actors,
    usecases,
    links: usecases.map(u => ['a', u.id]),
  };
}

for (const key of ['common', 'customer', 'appraiser', 'admin']) {
  const group = require(`./spec/${key}.cjs`);
  const s = spec(group);
  fs.writeFileSync(path.join(outDir, `${group.diagram.file}.json`), JSON.stringify(s, null, 1));
  console.log(group.diagram.file, s.usecases.length, 'use cases', `${s.boundary.w}x${s.boundary.h}`, s.usecases.map(u => u.label).join(' | '));
}
