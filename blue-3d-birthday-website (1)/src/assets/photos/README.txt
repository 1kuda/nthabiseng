=====================================================================
  YOUR 5 PHOTOS GO IN THIS FOLDER   (src/assets/photos/)
=====================================================================

Name them EXACTLY like this (.jpg, .jpeg, .png or .webp all work):

  photo-1.jpg   Parking lot at night: her tongue out, peace sign,
                you next to her with the straight face
  photo-2.jpg   The blurry one: she's laughing, you're covering your face
  photo-3.jpg   The field at dusk: both of you smiling big, peace sign
  photo-4.jpg   Her in the golden sunlight, eyes closed, white top,
                sheer curtain
  photo-5.jpg   Her with the red/pink hair and white top

Then run  npm run build  again.

WHY THIS FOLDER (and not public/)?
  The site builds into ONE self-contained index.html. Photos placed
  here are embedded straight into that file, so they show up wherever
  the page is opened. Files in public/ would NOT be included.

TIPS
  * Shrink each photo to about 1000px wide first (most phone photos are
    4000px+ and would make the page slow to load on her phone).
    A good target is 150-300 KB per photo.
  * photo-5 is a screenshot of a story editor. The page already crops
    out the phone buttons, but a clean crop of just her photo looks best.
  * Prefer to host the photos online instead? Open
    src/data/birthdayData.ts, find DEFAULT_POLAROID_MEMORIES and put
    the link in that photo's imageUrl (replace the localPhoto(...) call).
