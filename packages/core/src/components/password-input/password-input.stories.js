import '../text-input/text-input.css';
import '../../icons/icon.css';
import '../../icons/eye.css';

const getLabel = (id = 'input', required = false, label = 'Label text') =>
  `<label for="${id}" class="hds-text-input__label">${label}${
    required ? '<span class="hds-text-input__required">*</span>' : ''
  }</label>`;

export default {
  title: 'Components/Password input',
  decorators: [(storyFn) => `<div style="max-width: 400px">${storyFn()}</div>`],
};

export const Default = () => `
   <div class="hds-text-input">
     ${getLabel('input1')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input1"
         aria-describedby="input1-helper"
         class="hds-text-input__input"
         type="password"
       />
       <div class="hds-text-input__buttons">
         <button
           type="button"
           aria-label="Show password"
           class="hds-text-input__button"
         >
           <i class="hds-icon hds-icon--eye hds-icon--size-s" aria-hidden="true"></i>
         </button>
       </div>
     </div>
     <span id="input1-helper" class="hds-text-input__helper-text">Assistive text</span>
    </div>
`;

export const Invalid = () => `
   <div class="hds-text-input hds-text-input--invalid">
     ${getLabel('input2')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input2"
         aria-describedby="input2-helper input2-error"
         class="hds-text-input__input"
         type="password"
       />
       <div class="hds-text-input__buttons">
         <button
           type="button"
           aria-label="Show password"
           class="hds-text-input__button"
         >
           <i class="hds-icon hds-icon--eye hds-icon--size-s" aria-hidden="true"></i>
         </button>
       </div>
     </div>
     <span id="input2-error" class="hds-text-input__error-text">Invalid password</span>
     <span id="input2-helper" class="hds-text-input__helper-text">Assistive text</span>
    </div>
`;

export const Success = () => `
   <div class="hds-text-input hds-text-input--success">
     ${getLabel('input3')}
     <div class="hds-text-input__input-wrapper">
       <input
         id="input3"
         aria-describedby="input3-helper input3-success"
         class="hds-text-input__input"
         type="password"
       />
       <div class="hds-text-input__buttons">
         <button
           type="button"
           aria-label="Show password"
           class="hds-text-input__button"
         >
           <i class="hds-icon hds-icon--eye hds-icon--size-s" aria-hidden="true"></i>
         </button>
       </div>
     </div>
     <span id="input3-success" class="hds-text-input__success-text">Strong password</span>
     <span id="input3-helper" class="hds-text-input__helper-text">Assistive text</span>
    </div>
`;
