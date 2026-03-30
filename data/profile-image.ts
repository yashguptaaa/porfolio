/**
 * Profile photo — used in the navbar logo and About section.
 *
 * 1. Save your image under `public/` (e.g. `public/profile-image.jpeg`).
 * 2. Set `src` to the URL path (starts with `/`, must match the filename in `public/`).
 * 3. Set `src` to `null` to show the YG monogram in the nav and About instead.
 */

export interface ProfileImageConfig {
  src: string | null;
  alt: string;
}

export const profileImage: ProfileImageConfig = {
  src: "/profile-image.jpeg",
  alt: "Yash Gupta — Backend Engineer",
};
