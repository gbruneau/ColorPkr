import { Tool } from '../tool.js';
import { PaletteFormats } from './paletteFormats.js';
import toolBtIcon from './save.png';
import './file.css';

const DEFAULT_FILE_BASENAME = "ColorPkrPalette";

class SaveTool extends Tool {
    constructor() {
        super(() => this.showDialog());
        this.toolDiv.innerHTML = `
    <div class="dialogTool" id="saveTool">
        <h2>Save Palette</h2>
        <form action="" id="formSave">
            <div>
                <label for="inFileFormat">File format</label>
                <select id="inFileFormat" name="inFileFormat">
                    ${Object.entries(PaletteFormats).map(([id, format]) => `<option value="${id}">${format.label}</option>`).join('')}
                </select>
            </div>
            <div>
                <label for="inExclColor">Exclude color</label>
                <input type="checkbox" id="inExclColor" name="inExclColor" checked />
            </div>
            <div id="divExcludedColor">
                <label for="inExcludedColor">Excluded Color</label>
                <input type="color" id="inExcludedColor" name="inExcludedColor" value="#808080" />
            </div>
            <div>
                <input type="button" id="btCancelSave" value="Cancel" />
                <input type="button" id="btSubmitSave" value="Save" />
            </div>
        </form>
    </div>
  `
        const btCancel = this.toolDiv.querySelector('#btCancelSave');
        btCancel.addEventListener('click', () => {
            this.hideDialog();
        });
        const btSubmit = this.toolDiv.querySelector('#btSubmitSave');
        btSubmit.addEventListener('click', () => {
            const inExclColorChecked = this.toolDiv.querySelector('#inExclColor').checked;
            const inExcludedColorHex = this.toolDiv.querySelector('#inExcludedColor').value;
            const excludeColor = inExclColor.checked ? inExcludedColor.value : null;
            /** Download all the colors on a json file  */
            const colorsToSave = this.paletteDIV.querySelectorAll('.color-card');
            const jsonData = [];
            colorsToSave.forEach(card => {
                const colorObj = {
                    name: card._color._name,
                    hex: card._color._hex
                };
                if ((!inExclColorChecked) || (inExcludedColorHex != card._color._hex)) jsonData.push(colorObj)
            });

            const formatId = this.toolDiv.querySelector('#inFileFormat').value;
            const format = PaletteFormats[formatId];
            this.#download(format.write(jsonData), `${DEFAULT_FILE_BASENAME}${format.extension}`, format.mimeType);
            //** display a message for 2second before closing the dialog    */
            const message = document.createElement('div');
            message.classList.add('message');
            message.textContent = 'Palette saved';
            this.toolDiv.appendChild(message);
            setTimeout(() => {
                this.hideDialog();
                this.toolDiv.removeChild(message);
            }, 2000);
        });

        const inExclColor = this.toolDiv.querySelector('#inExclColor');
        const divExcludedColor = this.toolDiv.querySelector('#divExcludedColor');
        inExclColor.addEventListener('change', () => {
            if (inExclColor.checked) {
                divExcludedColor.style.visibility = 'visible';

            } else {
                divExcludedColor.style.visibility = 'hidden';
            }
        });


    }
    /** add click event to handle cancel */

    bindToPalette(paletteDIV) {
        this.paletteDIV = paletteDIV;
    }

    #download(content, fileName, contentType) {
        const a = document.createElement("a");
        const file = new Blob([content], { type: contentType });
        a.href = URL.createObjectURL(file);
        a.download = fileName;
        a.click();
    }
    addTool(aToolArea,aToolBar ) {
        const img=document.createElement('img');
        img.src=toolBtIcon;
        super.addTool(aToolArea,aToolBar,"Save palette",img);
    }
}


export { SaveTool };
export default { SaveTool };

