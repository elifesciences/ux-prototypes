// Which copy of the design system this prototype uses.
//   'linked' → the live ../journal-design-system (only while actively building alongside DS changes)
//   'frozen' → this prototype's own snapshot in ./_ds (every deployed prototype)
// Switch to 'frozen' with: npm run pull-ds  (it copies the DS in and flips this for you)
export const DS_MODE = 'frozen';
