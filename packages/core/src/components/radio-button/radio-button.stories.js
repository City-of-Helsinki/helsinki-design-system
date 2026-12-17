import './radio-button.css';
import '../selection-group/selection-group.css';

export default {
  title: 'Components/Radio button',
};

// Radio buttons are always used in a group: a selection group (a fieldset with a legend),
// and all radio buttons in the group have the same name.

export const Default = () => `
  <fieldset class="hds-selection-group">
    <legend class="hds-selection-group__legend">Label</legend>
    <div class="hds-selection-group__items">
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-default-1" class="hds-radio-button__input" name="radio-default" value="1" />
          <label for="radio-default-1" class="hds-radio-button__label">Option 1</label>
        </div>
      </div>
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-default-2" class="hds-radio-button__input" name="radio-default" value="2" />
          <label for="radio-default-2" class="hds-radio-button__label">Option 2</label>
        </div>
      </div>
    </div>
  </fieldset>
`;

export const Selected = () => `
  <fieldset class="hds-selection-group">
    <legend class="hds-selection-group__legend">Label</legend>
    <div class="hds-selection-group__items">
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-selected-1" class="hds-radio-button__input" name="radio-selected" value="1" checked />
          <label for="radio-selected-1" class="hds-radio-button__label">Option 1</label>
        </div>
      </div>
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-selected-2" class="hds-radio-button__input" name="radio-selected" value="2" />
          <label for="radio-selected-2" class="hds-radio-button__label">Option 2</label>
        </div>
      </div>
    </div>
  </fieldset>
`;

export const Disabled = () => `
  <fieldset class="hds-selection-group">
    <legend class="hds-selection-group__legend">Label</legend>
    <div class="hds-selection-group__items">
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-disabled-1" class="hds-radio-button__input" name="radio-disabled" value="1" disabled />
          <label for="radio-disabled-1" class="hds-radio-button__label">Option 1</label>
        </div>
      </div>
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-disabled-2" class="hds-radio-button__input" name="radio-disabled" value="2" disabled />
          <label for="radio-disabled-2" class="hds-radio-button__label">Option 2</label>
        </div>
      </div>
    </div>
  </fieldset>
`;

export const SelectedDisabled = () => `
  <fieldset class="hds-selection-group">
    <legend class="hds-selection-group__legend">Label</legend>
    <div class="hds-selection-group__items">
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-selected-disabled-1" class="hds-radio-button__input" name="radio-selected-disabled" value="1" checked disabled />
          <label for="radio-selected-disabled-1" class="hds-radio-button__label">Option 1</label>
        </div>
      </div>
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-selected-disabled-2" class="hds-radio-button__input" name="radio-selected-disabled" value="2" disabled />
          <label for="radio-selected-disabled-2" class="hds-radio-button__label">Option 2</label>
        </div>
      </div>
    </div>
  </fieldset>
`;
SelectedDisabled.storyName = 'Selected & disabled';

export const WithHelperText = () => `
  <fieldset class="hds-selection-group">
    <legend class="hds-selection-group__legend">Label</legend>
    <div class="hds-selection-group__items">
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-with-helper-1" class="hds-radio-button__input" name="radio-with-helper" value="1" aria-describedby="radio-with-helper-1-helper" />
          <label for="radio-with-helper-1" class="hds-radio-button__label">Option 1</label>
          <span id="radio-with-helper-1-helper" class="helper-text">Assistive text</span>
        </div>
      </div>
      <div class="hds-selection-group__item">
        <div class="hds-radio-button">
          <input type="radio" id="radio-with-helper-2" class="hds-radio-button__input" name="radio-with-helper" value="2" />
          <label for="radio-with-helper-2" class="hds-radio-button__label">Option 2</label>
        </div>
      </div>
    </div>
  </fieldset>
`;
