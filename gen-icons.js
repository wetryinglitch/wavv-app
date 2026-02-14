const { createCanvas } = require('canvas');
const fs = require('fs');

[192, 512].forEach(size => {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  // Gradient background
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#7c3aed');
  g.addColorStop(1, '#ec4899');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * 0.2);
  ctx.fill();
  // Text
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${size*0.25}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🌊', size/2, size*0.38);
  ctx.font = `900 ${size*0.18}px sans-serif`;
  ctx.fillText('WAVV', size/2, size*0.65);
  fs.writeFileSync(`icons/icon-${size}.png`, c.toBuffer('image/png'));
});
console.log('Icons generated');
