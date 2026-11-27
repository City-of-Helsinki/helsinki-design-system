import './search-input.css';
import '../../icons/icon.css';
import '../../icons/search.css';

export default {
  title: 'Components/Search input',
  decorators: [(storyFn) => `<div style="max-width: 420px;">${storyFn()}</div>`],
};

export const Default = () => `
  <div class="hds-search-input">
    <label for="example" class="hds-search-input__label">Search</label>
    <div class="hds-search-input__input-wrapper">
      <input
        id="example"
        aria-describedby="example-helper"
        class="hds-search-input__input"
        type="text"
        placeholder="Placeholder"
      />
      <div class="hds-search-input__buttons">
        <button
          type="button"
          aria-label="Search"
          class="hds-search-input__button"
        >
          <i class="hds-icon hds-icon--search hds-icon--size-s" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <span id="example-helper" class="hds-search-input__helper-text">Assistive text</span>
  </div>
`;
