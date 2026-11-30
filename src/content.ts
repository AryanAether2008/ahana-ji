/* ========================================================================
   EVERYTHING YOU MIGHT WANT TO PERSONALISE LIVES IN THIS ONE FILE.
   No other file needs to change to edit the words on the site.
   ======================================================================== */

/* ---------------------------------------------------------------
   THE FIVE PHOTOGRAPHS
   1. Put your five photos inside the "public/photos/" folder.
   2. Name them exactly:  photo1.jpg  photo2.jpg  photo3.jpg
                          photo4.jpg  photo5.jpg
   Nothing else to do — each frame below loads its photo by name.
   If a photo file is missing, the frame shows a cute "place a
   memory here" placeholder instead (you can see this right now).
   The caption under each photo is also editable here.
---------------------------------------------------------------- */
export const photos = [
  {
    file: 'photos/photo1.jpg',
    caption: 'Edit this caption... ♡',
  },
  {
    file: 'photos/photo2.jpg',
    caption: 'Edit this caption... ♡',
  },
  {
    file: 'photos/photo3.jpg',
    caption: 'Edit this caption... ♡',
  },
  {
    file: 'photos/photo4.jpg',
    caption: 'Edit this caption... ♡',
  },
  {
    file: 'photos/photo5.jpg',
    caption: 'Edit this caption... ♡',
  },
];

/* ---------------------------------------------------------------
   THE LETTER
   Replace the text between the backticks with your own letter.
   Leave a blank line between paragraphs — they will be spaced
   naturally on the page.
---------------------------------------------------------------- */
export const letter = `MY LETTER GOES HERE.

Write your letter in this file and it will appear on the stationery exactly like this, paragraph after paragraph.

Every blank line starts a new paragraph, so you can space it out beautifully.`;

/* ---------------------------------------------------------------
   THE OTHER WORDS ON THE SITE
---------------------------------------------------------------- */
export const copy = {
  opening: {
    title: 'To my favourite person...',
    subtitle: 'I made a little something for you.',
    button: 'Open this little world ♡',
  },
  scrapbook: {
    heading: 'Five little pieces of my favourite story.',
    moreButton: "There's something more... ♡",
    placeholderTop: 'Place a memory here',
  },
  letterSection: {
    heading: 'To my favourite little plot twist...',
    signOff: 'Happy one month, my love. ♡',
  },
};
