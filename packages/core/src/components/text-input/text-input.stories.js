import './text-input.css';
import '../../icons/icon.css';

const getLabel = (id = 'input', required = false, label = 'Label text') =>
  `<label for="${id}" class="hds-text-input__label">${label}${
    required ? '<span class="hds-text-input__required">*</span>' : ''
  }</label>`;
const getHelperText = (id, text = 'Assistive text') =>
  `<span id="${id}-helper" class="hds-text-input__helper-text">${text}</span>`;
const getErrorText = (id, text = 'Error text') =>
  `<span id="${id}-error" class="hds-text-input__error-text">${text}</span>`;
const getSuccessText = (id, text = 'Success text') =>
  `<span id="${id}-success" class="hds-text-input__success-text">${text}</span>`;
const getInfoText = (id, text = 'Info text') =>
  `<span id="${id}-info" class="hds-text-input__info-text">${text}</span>`;

export default {
  title: 'Components/Text input',
  decorators: [(storyFn) => `<div style="max-width: 400px">${storyFn()}</div>`],
};

export const Default = () => `
    <div class="hds-text-input">
      ${getLabel()}
      <div class="hds-text-input__input-wrapper">
        <input
          id="input"
          aria-describedby="input-helper"
          class="hds-text-input__input"
          type="text"
          placeholder="Placeholder"
          data-playwright="true"
        />
      </div>
      ${getHelperText('input')}
    </div>
`;

export const ReadOnly = () => `
    <div class="hds-text-input">
      ${getLabel('input2')}
      <div class="hds-text-input__input-wrapper">
        <input
          id="input2"
          aria-describedby="input2-helper"
          class="hds-text-input__input"
          type="text"
          value="Text input value"
          readonly
          data-playwright="true"
        />
      </div>
      ${getHelperText('input2')}
    </div>
`;
ReadOnly.storyName = 'Read-only';

export const Disabled = () => `
    <div class="hds-text-input">
      ${getLabel('input3')}
      <div class="hds-text-input__input-wrapper">
        <input
          id="input3"
          aria-describedby="input3-helper"
          class="hds-text-input__input"
          type="text"
          value="Text input value"
          disabled
          data-playwright="true"
        />
      </div>
      ${getHelperText('input3')}
    </div>
`;

export const Invalid = () => `
   <div class="hds-text-input hds-text-input--invalid">
     ${getLabel('input4')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input4"
         aria-describedby="input4-helper input4-error"
         class="hds-text-input__input"
         type="text"
         placeholder="Placeholder"
       />
     </div>
     ${getErrorText('input4')}
     ${getHelperText('input4')}
    </div>
`;

export const Success = () => `
   <div class="hds-text-input hds-text-input--success">
     ${getLabel('input6')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input6"
         aria-describedby="input6-helper input6-success"
         class="hds-text-input__input"
         type="text"
         placeholder="Placeholder"
       />
     </div>
     ${getSuccessText('input6')}
     ${getHelperText('input6')}
    </div>
`;

export const Info = () => `
   <div class="hds-text-input hds-text-input--info">
     ${getLabel('input7')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input7"
         aria-describedby="input7-helper input7-info"
         class="hds-text-input__input"
         type="text"
         placeholder="Placeholder"
       />
     </div>
     ${getInfoText('input7')}
     ${getHelperText('input7')}
    </div>
`;

export const Required = () => `
   <div class="hds-text-input">
     ${getLabel('input5', true)}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input5"
         aria-describedby="input5-helper"
         class="hds-text-input__input"
         type="text"
         placeholder="Placeholder"
         required
       />
     </div>
     ${getHelperText('input5')}
    </div>
`;
