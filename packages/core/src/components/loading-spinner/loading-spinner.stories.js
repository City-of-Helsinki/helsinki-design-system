import './loading-spinner.css';

export default {
  title: 'Components/Loading spinner',
};

export const Default = () => `
  <div aria-hidden="true" class="hds-loading-spinner">
    <div></div>
    <div></div>
    <div></div>
  </div>
`;

export const Small = () => `
  <div aria-hidden="true" class="hds-loading-spinner hds-loading-spinner--small">
    <div></div>
    <div></div>
    <div></div>
  </div>
`;

export const CustomTheme = () => `
  <style>
    .hds-loading-spinner.custom-single-color {
      --spinner-color: var(--color-tram);
    }
  </style>
  <div aria-hidden="true" class="hds-loading-spinner custom-single-color">
    <div></div>
    <div></div>
    <div></div>
  </div>

  <br />

  <style>
    .hds-loading-spinner.custom-multi-color {
      --spinner-color-stage1: var(--color-coat-of-arms);
      --spinner-color-stage2: var(--color-tram);
      --spinner-color-stage3: var(--color-metro);
    }
  </style>
  <div aria-hidden="true" class="hds-loading-spinner hds-loading-spinner--multicolor custom-multi-color">
    <div></div>
    <div></div>
    <div></div>
  </div>
`;
CustomTheme.storyName = 'Custom theme';
