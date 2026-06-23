Place your uploaded image here as `origen-story.jpg`.

Recommended: add the file at `src/assets/images/origen-story.jpg` (JPEG/PNG). The About page imports it as:

import origenStoryImage from '../assets/images/origen-story.jpg'

and displays it with `className="w-full h-full object-cover"` inside a rounded, shadowed wrapper.

If you prefer to use `/public/images/` instead, place the file at `/public/images/origen-story.jpg` and update the `src` in `src/pages/About.jsx` to `src="/images/origen-story.jpg"`.