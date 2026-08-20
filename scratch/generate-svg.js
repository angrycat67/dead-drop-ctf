const fs = require('fs');
const path = require('path');

const desktopAscii = [
  "██████╗ ███████╗ █████╗ ██████╗     ██████╗ ██████╗  ██████╗ ██████╗     ██████╗████████╗███████╗",
  "██╔══██╗██╔════╝██╔══██╗██╔══██╗    ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗    ██╔════╝╚══██╔══╝██╔════╝",
  "██║  ██║█████╗  ███████║██║  ██║    ██║  ██║██████╔╝██║   ██║██████╔╝    ██║        ██║   █████╗  ",
  "██║  ██║██╔══╝  ██╔══██║██║  ██║    ██║  ██║██╔══██╗██║   ██║██╔═══╝     ██║        ██║   ██╔══╝  ",
  "██████╔╝███████╗██║  ██║██████╔╝    ██████╔╝██║  ██║╚██████╔╝██║         ╚██████╗   ██║   ██║     ",
  "╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝     ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═╝          ╚═════╝   ╚═╝   ╚═╝     "
];

function generateComponent(name, lines) {
  const charW = 10;
  const charH = 16;
  const strokeW = 1.8;
  
  let maxCols = 0;
  lines.forEach(l => { if (l.length > maxCols) maxCols = l.length; });
  const totalRows = lines.length;
  
  const width = maxCols * charW;
  const height = totalRows * charH;
  
  let elements = [];
  
  for (let r = 0; r < totalRows; r++) {
    const line = lines[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      const x = c * charW;
      const y = r * charH;
      const cx = x + charW / 2;
      const cy = y + charH / 2;
      const off = 2.2;
      const key = `${r}_${c}`;
      
      switch (ch) {
        case '█':
          elements.push(`      <rect key="${key}" x="${x}" y="${y}" width="${charW}" height="${charH}" fill="currentColor" />`);
          break;
        case '═':
          elements.push(`      <line key="${key}_1" x1="${x}" y1="${cy - off}" x2="${x + charW}" y2="${cy - off}" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <line key="${key}_2" x1="${x}" y1="${cy + off}" x2="${x + charW}" y2="${cy + off}" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        case '║':
          elements.push(`      <line key="${key}_1" x1="${cx - off}" y1="${y}" x2="${cx - off}" y2="${y + charH}" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <line key="${key}_2" x1="${cx + off}" y1="${y}" x2="${cx + off}" y2="${y + charH}" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        case '╔':
          elements.push(`      <path key="${key}_1" d="M ${cx - off} ${y + charH} L ${cx - off} ${cy - off} L ${x + charW} ${cy - off}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <path key="${key}_2" d="M ${cx + off} ${y + charH} L ${cx + off} ${cy + off} L ${x + charW} ${cy + off}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        case '╗':
          elements.push(`      <path key="${key}_1" d="M ${x} ${cy - off} L ${cx + off} ${cy - off} L ${cx + off} ${y + charH}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <path key="${key}_2" d="M ${x} ${cy + off} L ${cx - off} ${cy + off} L ${cx - off} ${y + charH}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        case '╚':
          elements.push(`      <path key="${key}_1" d="M ${cx - off} ${y} L ${cx - off} ${cy + off} L ${x + charW} ${cy + off}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <path key="${key}_2" d="M ${cx + off} ${y} L ${cx + off} ${cy - off} L ${x + charW} ${cy - off}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        case '╝':
          elements.push(`      <path key="${key}_1" d="M ${x} ${cy + off} L ${cx + off} ${cy + off} L ${cx + off} ${y}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          elements.push(`      <path key="${key}_2" d="M ${x} ${cy - off} L ${cx - off} ${cy - off} L ${cx - off} ${y}" fill="none" stroke="currentColor" strokeWidth="${strokeW}" />`);
          break;
        default:
          break;
      }
    }
  }
  
  return `export function ${name}({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${width} ${height}"
      fill="none"
      role="img"
      aria-label="DEAD DROP CTF"
      className={className}
    >
      <title>DEAD DROP CTF</title>
${elements.join('\n')}
    </svg>
  );
}
`;
}

const componentContent = generateComponent('DesktopAsciiBanner', desktopAscii);
const compPath = path.join(__dirname, '..', 'components', 'ui', 'DesktopAsciiBanner.tsx');
fs.writeFileSync(compPath, componentContent, 'utf8');
console.log('Saved DesktopAsciiBanner.tsx to:', compPath);
