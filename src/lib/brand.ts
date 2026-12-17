/**
 * The Zenova Z-mark as data, shared by the logo and the preloader.
 *
 * Ported verbatim from the previous site. There is no standalone .svg of this
 * glyph anywhere in the brand assets, so this path is the canonical vector.
 * It is one closed outline, which the preloader relies on: drawn inside a
 * larger rectangle with fill-rule evenodd it becomes a Z-shaped hole.
 */
export const LOGO_MARK =
  'M14.3612 147.449C2.98475 154 0.140625 166.556 0.140625 172.015L0.14064 515.939C0.14064 533.954 10.9754 532.999 16.3928 530.269L337.372 343.977C369.876 327.6 376.648 348.071 375.971 360.354V401.298C377.596 430.777 364.459 447.7 357.687 452.477L48.897 632.628C6.64147 653.919 -1.21372 691.996 0.140625 708.373V908.996C6.64147 999.071 75.9838 994.295 109.842 980.647C190.426 934.244 354.03 839.802 363.782 833.251C373.533 826.7 375.971 834.615 375.971 839.392L378.002 970.411C397.505 1042.47 460.617 1033.19 489.736 1019.54L723.36 884.43C742.862 874.604 745.029 861.956 743.675 856.86V507.751C743.675 493.011 731.486 496.15 725.391 499.562C630.587 554.836 434.072 669.068 406.443 683.807C378.815 698.547 369.199 685.854 367.845 677.666V606.015C367.845 591.275 386.806 575.307 396.286 569.166L694.918 395.156C737.174 375.503 745.029 332.376 743.675 313.269V110.6C735.549 31.9883 664.446 36.9015 629.91 49.1845L382.065 192.486C369.064 200.675 367.168 194.534 367.845 190.439L365.813 75.7977C356.062 -17.5533 283.198 -5.40671 247.985 12.3354C174.851 54.6436 25.7377 140.898 14.3612 147.449Z';

/** The mark's box, in the units of LOGO_MARK. */
export const LOGO_W = 744;
export const LOGO_H = 1029;
export const LOGO_VIEWBOX = `0 0 ${LOGO_W} ${LOGO_H}`;

/**
 * The deepest point of the mark near its centre, and the radius of the largest
 * circle around it that stays inside the shape (viewBox units). Measured once
 * by rasterising LOGO_MARK and searching for the point furthest from any edge.
 * The preloader zooms its Z-shaped window about this point: scaled until that
 * circle holds the whole screen, the window is guaranteed to cover it.
 * Re-measure if the mark ever changes.
 */
export const LOGO_CORE = { x: 452, y: 442, r: 79 } as const;
