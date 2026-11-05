import { Tool } from '../tool.js';
import { Color, ColorCard, ColorContext } from '../colorCard/colorCard.js';
import { PaletteFormats } from './paletteFormats.js';
import toolBtIcon from './open.png';
import './file.css';



class OpenTool extends Tool {
    constructor() {
        super(() => this.showDialog());
        this.toolDiv.innerHTML = `
    <div class="dialogTool" id="openTool">
        <h2>Open Palette</h2>
        <form action="" id="formOpen">
            <div>
                <input type="file" id="inFile" name="inFile" accept=".json,.gpl" />
            </div>
            <div>
                <input type="button" id="btCancelOpen" value="Cancel" />
                <input type="button" id="btSubmitOpen" value="Open" />
            </div>
        </form>
    </div>
  `
        const btCancel = this.toolDiv.querySelector('#btCancelOpen');
        btCancel.addEventListener('click', () => {
            this.hideDialog();
        });
        const btSubmit = this.toolDiv.querySelector('#btSubmitOpen');
        btSubmit.addEventListener('click', () => {
            const inFile = this.toolDiv.querySelector('#inFile');
            const file = inFile.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                const formatId = file.name.toLowerCase().endsWith('.gpl') ? 'gpl' : 'json';
                const colors = PaletteFormats[formatId].parse(e.target.result);
                this.paletteDIV.innerHTML = '';
                this.paletteDIV.ColorPalette.clearPalette();
                colors.forEach(color => {
                    const aColor = new Color(color.hex, color.name);
                    const aColorCard = new ColorCard(aColor, ColorContext.Palette);
                    this.paletteDIV.appendChild(aColorCard);
                    this.paletteDIV.ColorPalette.addColorToPalette(aColor);
                });
                this.paletteDIV.isCommited = false;
                this.paletteDIV.dispatchEvent(new CustomEvent('colorPaletteChange', { detail: false }));
            };
            reader.readAsText(file);
            this.hideDialog();
        });
    }
    bindToPalette(paletteDIV) {
        this.paletteDIV = paletteDIV;
    }
    addTool(aToolArea,aToolBar) {
        const img=document.createElement('img');
        img.src=toolBtIcon;
        super.addTool( aToolArea,aToolBar, "Open palette file", img);
    }
}


export { OpenTool };
export default { OpenTool };
