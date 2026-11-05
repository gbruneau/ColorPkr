import { Color } from '../colorCard/colorCard.js';

/** registry of supported palette file formats for Open/Save */
const PaletteFormats = {
    json: {
        label: 'JSON (.json)',
        extension: '.json',
        mimeType: 'text/plain',
        parse(text) {
            const json = JSON.parse(text);
            const colors = [];
            json.forEach(color => {
                if (color.name || color.hex) {
                    colors.push({ name: color.name, hex: color.hex });
                }
                /** Title, Hexcolor fields for backward compatibility */
                if (color.Title && color.Hexcolor) {
                    colors.push({ name: color.Title, hex: color.Hexcolor });
                }
            });
            return colors;
        },
        write(colors) {
            return JSON.stringify(colors);
        }
    },
    gpl: {
        label: 'GIMP Palette (.gpl)',
        extension: '.gpl',
        mimeType: 'text/plain',
        parse(text) {
            const colors = [];
            const lines = text.split(/\r?\n/);
            for (const rawLine of lines) {
                const line = rawLine.trim();
                if (!line) continue;
                if (line.startsWith('GIMP Palette')) continue;
                if (line.startsWith('Name:')) continue;
                if (line.startsWith('Columns:')) continue;
                if (line.startsWith('#')) continue;
                const match = line.match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*(.*)$/);
                if (!match) continue;
                const r = Math.min(255, parseInt(match[1], 10));
                const g = Math.min(255, parseInt(match[2], 10));
                const b = Math.min(255, parseInt(match[3], 10));
                const name = match[4].trim();
                const hex = Color.rgbToHex(r, g, b);
                colors.push({ name: name || hex, hex });
            }
            return colors;
        },
        write(colors) {
            let out = 'GIMP Palette\nName: ColorPkr Palette\nColumns: 1\n#\n';
            colors.forEach(color => {
                const { r, g, b } = new Color(color.hex).rgbObject;
                const name = color.name || color.hex;
                out += `${r} ${g} ${b}\t${name}\n`;
            });
            return out;
        }
    }
};

export { PaletteFormats };
export default { PaletteFormats };
