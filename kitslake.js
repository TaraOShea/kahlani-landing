/* ==========================================================================
   KitsLake: the finished KAHLANI chain pattern as a background that lies
   still, and moves like very calm water only while the mouse is over it.

   Self-contained, no dependencies. Lift this block as it is.

     const lake = new KitsLake(canvasElement, {
       fg: '#EA2B22', bg: '#161616',   // one of the four approved combinations
       amount: 2.3,                    // how far the surface moves, in CSS px
       reach: 'cursor',                // 'cursor' = only near the mouse, 'whole' = all of it
       links: 'fine',                  // 'fine' | 'large', or set cell
       cell: 0                         // repeat width in CSS px, 0 = automatic
     });
     lake.set({ amount: 1.3 });
     lake.destroy();

   Put the canvas behind the page content. It listens on the document, so it
   does not need to receive the mouse itself.
   Artwork: KAHLANI-pattern tile, 183 x 178.25 pt, from 04_EXPORTS / 06_Pattern.
   ========================================================================== */
(function () {
  const TILE_W = 183, TILE_H = 178.25;
  const MONO_D = "M124.03 36.133C122.098 37.185 120.241 38.107 118.227 38.942C117.965 39.05 117.795 39.306 117.795 39.589L117.795 48.788C117.795 49.018 117.908 49.233 118.096 49.364C118.285 49.494 118.526 49.524 118.741 49.443C124.477 47.288 129.665 44.413 134.633 40.966C134.821 40.835 134.933 40.621 134.934 40.392C134.934 40.164 134.823 39.949 134.636 39.818C134.61 39.8 134.585 39.782 134.559 39.764C133.252 38.862 131.803 38.179 130.317 37.63C128.953 37.126 127.55 36.734 126.134 36.406C125.965 36.366 125.796 36.328 125.627 36.291C125.549 36.273 125.471 36.254 125.392 36.239C125.314 36.224 125.233 36.222 125.155 36.207C125.05 36.186 124.946 36.159 124.842 36.136C124.732 36.111 124.622 36.087 124.511 36.063C124.348 36.028 124.177 36.053 124.03 36.133ZM64.763 38.854C62.759 38.022 60.905 37.105 58.986 36.057C58.839 35.977 58.668 35.952 58.504 35.987C58.393 36.011 58.283 36.035 58.172 36.06C58.068 36.083 57.965 36.109 57.86 36.131C57.808 36.143 57.755 36.151 57.702 36.157C57.696 36.157 57.629 36.163 57.623 36.164C57.615 36.165 57.552 36.179 57.544 36.181C57.479 36.195 57.414 36.209 57.349 36.224C57.179 36.261 57.01 36.3 56.841 36.339C55.451 36.662 54.073 37.047 52.732 37.538C51.231 38.089 49.768 38.774 48.448 39.683C48.423 39.7 48.398 39.717 48.373 39.735C48.185 39.866 48.073 40.081 48.074 40.31C48.074 40.539 48.187 40.753 48.375 40.884C53.338 44.32 58.52 47.2 64.248 49.356C64.464 49.437 64.705 49.407 64.893 49.276C65.082 49.145 65.195 48.93 65.195 48.701L65.195 39.5C65.195 39.217 65.025 38.962 64.763 38.854ZM118.227 139.388C120.237 140.221 122.095 141.14 124.019 142.19C124.166 142.27 124.337 142.295 124.501 142.26C124.611 142.236 124.722 142.212 124.832 142.187C124.936 142.163 125.04 142.137 125.144 142.116C125.183 142.108 125.223 142.101 125.263 142.096C125.302 142.091 125.342 142.09 125.382 142.083C125.473 142.067 125.565 142.043 125.655 142.023C125.825 141.985 125.994 141.947 126.163 141.908C127.578 141.578 128.982 141.185 130.345 140.679C131.832 140.129 133.28 139.443 134.585 138.538C134.599 138.528 134.613 138.518 134.627 138.508C134.815 138.377 134.927 138.162 134.926 137.933C134.926 137.704 134.813 137.49 134.625 137.359C129.659 133.922 124.474 131.041 118.741 128.887C118.526 128.806 118.285 128.836 118.097 128.966C117.908 129.097 117.795 129.312 117.795 129.542L117.795 138.741C117.795 139.024 117.965 139.28 118.227 139.388ZM27.434 133.371C30.407 137.975 34.144 142.004 38.445 145.265C30.155 153.005 23.235 162.365 17.705 172.355C15.025 175.165 8.955 176.595 5.025 176.735C4.255 176.765 3.635 177.415 3.635 178.185L3.635 179.005C3.635 179.285 3.865 179.565 4.145 179.565L37.045 179.565C38.295 179.565 39.305 178.555 39.305 177.305C39.305 177.025 39.075 176.745 38.795 176.745C34.655 176.745 30.325 176.525 28.335 173.295C32.925 164.525 39.155 156.645 46.845 150.315C52.955 153.145 59.755 154.615 66.835 154.375C66.505 159.315 66.895 164.395 66.695 169.395C66.425 176.305 60.425 176.765 54.685 176.745L54.685 179.005C54.685 179.285 54.915 179.565 55.195 179.565L89.545 179.565C89.995 179.565 90.355 179.205 90.355 178.755L90.355 177.295C90.355 177.015 90.125 176.735 89.845 176.735C84.605 176.735 79.035 176.405 78.355 170.045C78.225 168.815 78.355 167.485 78.355 166.245L78.355 152.435C83.615 150.815 88.935 148.035 91.475 143.715C93.995 148.075 99.345 150.885 104.635 152.505L104.635 166.315C104.635 167.555 104.765 168.875 104.635 170.115C103.945 176.475 98.375 176.805 93.145 176.805C92.855 176.805 92.635 177.085 92.635 177.365L92.635 178.825C92.635 179.275 92.995 179.635 93.445 179.635L127.795 179.635C128.085 179.635 128.305 179.355 128.305 179.075L128.305 176.815C122.565 176.835 116.565 176.385 116.295 169.465C116.105 164.465 116.485 159.385 116.155 154.445C123.235 154.685 130.025 153.215 136.145 150.385C143.845 156.725 150.075 164.595 154.655 173.365C152.675 176.595 148.335 176.815 144.195 176.815C143.905 176.815 143.685 177.095 143.685 177.375C143.685 178.625 144.695 179.635 145.945 179.635L178.845 179.635C179.135 179.635 179.355 179.355 179.355 179.075L179.355 178.255C179.355 177.485 178.735 176.825 177.965 176.805C174.035 176.665 167.965 175.235 165.285 172.425C159.755 162.435 152.835 153.085 144.545 145.335C148.838 142.08 152.57 138.059 155.54 133.466C154.677 132.962 153.836 132.422 153.021 131.843C152 131.119 151.02 130.337 150.073 129.518C149.529 129.048 148.995 128.565 148.468 128.076C148.302 127.921 148.137 127.766 147.973 127.611C147.915 127.556 147.857 127.501 147.799 127.446C147.77 127.419 147.742 127.389 147.711 127.364C147.681 127.339 147.646 127.317 147.614 127.293C146.6 129.036 145.45 130.7 144.145 132.245C142.005 134.795 139.475 136.995 136.685 138.805C133.635 141.455 129.345 142.775 125.485 143.595C125.475 143.595 125.465 143.595 125.445 143.585C122.455 144.285 119.375 144.595 116.295 144.475L116.295 138.725L116.295 113.185C116.295 108.715 116.205 104.235 116.295 99.775C116.335 97.955 116.225 96.645 117.275 94.915C119.455 91.295 123.975 91.485 127.795 91.485C128.085 91.485 128.305 91.205 128.305 90.925L128.305 87.395C128.305 87.115 128.075 86.835 127.795 86.835C123.975 86.835 119.465 87.035 117.275 83.405C116.225 81.675 116.335 80.375 116.295 78.545C116.205 74.075 116.295 69.595 116.295 65.135L116.295 39.595L116.295 33.845C119.365 33.735 122.455 34.035 125.445 34.735C125.455 34.735 125.465 34.715 125.485 34.725C129.345 35.545 133.635 36.865 136.685 39.515C139.475 41.325 142.005 43.525 144.145 46.075C145.447 47.627 146.607 49.297 147.626 51.048C147.658 51.024 147.692 51.002 147.722 50.976C147.752 50.95 147.78 50.921 147.809 50.893C147.867 50.838 147.925 50.783 147.983 50.728C148.147 50.572 148.312 50.417 148.478 50.262C148.994 49.781 149.517 49.307 150.051 48.844C151.017 48.006 152.019 47.208 153.064 46.47C153.87 45.901 154.701 45.371 155.554 44.875C152.582 40.273 148.845 36.245 144.545 32.985C152.835 25.245 159.755 15.885 165.285 5.895C167.965 3.085 174.035 1.655 177.965 1.515C178.735 1.485 179.355 0.835 179.355 0.065L179.355 -0.755C179.355 -1.035 179.125 -1.315 178.845 -1.315L145.945 -1.315C144.695 -1.315 143.685 -0.305 143.685 0.945C143.685 1.225 143.915 1.505 144.195 1.505C148.335 1.505 152.665 1.725 154.655 4.955C150.065 13.725 143.835 21.605 136.145 27.935C130.035 25.105 123.235 23.635 116.155 23.875C116.485 18.935 116.095 13.855 116.295 8.855C116.565 1.945 122.565 1.485 128.305 1.505L128.305 -0.755C128.305 -1.035 128.075 -1.315 127.795 -1.315L93.445 -1.315C92.995 -1.315 92.635 -0.955 92.635 -0.505L92.635 0.955C92.635 1.235 92.865 1.515 93.145 1.515C98.385 1.515 103.955 1.845 104.635 8.205C104.765 9.435 104.635 10.765 104.635 12.005L104.635 25.815C99.375 27.435 94.055 30.215 91.515 34.535C88.995 30.175 83.645 27.365 78.355 25.745L78.355 11.935C78.355 10.695 78.225 9.375 78.355 8.135C79.045 1.775 84.615 1.445 89.845 1.445C90.135 1.445 90.355 1.165 90.355 0.885L90.355 -0.575C90.355 -1.025 89.995 -1.385 89.545 -1.385L55.195 -1.385C54.905 -1.385 54.685 -1.105 54.685 -0.825L54.685 1.435C60.425 1.415 66.425 1.865 66.695 8.785C66.885 13.785 66.505 18.865 66.835 23.805C59.755 23.565 52.965 25.035 46.845 27.865C39.145 21.525 32.915 13.655 28.335 4.885C30.315 1.655 34.655 1.435 38.795 1.435C39.085 1.435 39.305 1.155 39.305 0.875C39.305 -0.375 38.295 -1.385 37.045 -1.385L4.145 -1.385C3.855 -1.385 3.635 -1.105 3.635 -0.825L3.635 -0.005C3.635 0.765 4.255 1.425 5.025 1.445C8.955 1.585 15.035 3.015 17.705 5.825C23.235 15.815 30.155 25.165 38.445 32.915C34.151 36.171 30.418 40.193 27.448 44.787C28.299 45.284 29.13 45.816 29.935 46.385C30.979 47.124 31.98 47.922 32.947 48.759C33.481 49.221 34.005 49.694 34.522 50.175C34.688 50.329 34.853 50.484 35.017 50.64C35.075 50.695 35.133 50.75 35.191 50.805C35.22 50.832 35.248 50.861 35.278 50.887C35.308 50.913 35.343 50.935 35.375 50.958C36.389 49.215 37.54 47.551 38.845 46.005C40.985 43.455 43.515 41.255 46.305 39.445C49.355 36.795 53.645 35.475 57.505 34.655C57.515 34.655 57.525 34.655 57.545 34.665C60.535 33.965 63.615 33.655 66.695 33.775L66.695 39.525L66.695 65.065C66.695 69.535 66.785 74.015 66.695 78.475C66.655 80.295 66.765 81.605 65.715 83.335C63.525 86.955 59.015 86.765 55.195 86.765C54.905 86.765 54.685 87.045 54.685 87.325L54.685 90.855C54.685 91.135 54.915 91.415 55.195 91.415C59.015 91.415 63.525 91.215 65.715 94.845C66.765 96.575 66.655 97.875 66.695 99.705C66.785 104.175 66.695 108.655 66.695 113.115L66.695 138.655L66.695 144.405C63.625 144.515 60.535 144.215 57.545 143.515C57.535 143.515 57.525 143.535 57.505 143.525C53.645 142.705 49.355 141.385 46.305 138.735C43.515 136.925 40.985 134.725 38.845 132.175C37.545 130.626 36.386 128.958 35.368 127.209C35.325 127.239 35.277 127.268 35.238 127.302C35.208 127.328 35.18 127.357 35.151 127.385C35.093 127.44 35.035 127.495 34.977 127.55C34.813 127.706 34.648 127.861 34.482 128.015C33.965 128.496 33.442 128.97 32.908 129.432C31.96 130.251 30.98 131.032 29.957 131.755C29.141 132.332 28.299 132.87 27.434 133.371ZM103.145 42.936L101.725 41.995C98.465 39.835 101.965 37.705 104.645 36.505L104.645 42.755L104.645 75.375C104.645 76.875 104.765 78.425 104.645 79.925C104.125 86.515 98.085 86.845 92.635 86.835L92.635 89.095C92.635 89.095 92.635 89.135 92.645 89.155C92.645 89.175 92.635 89.195 92.635 89.215L92.635 91.475C98.085 91.455 104.125 91.785 104.645 98.385C104.765 99.885 104.645 101.435 104.645 102.935L104.645 135.555L104.645 141.805C101.965 140.605 98.465 138.475 101.725 136.315L103.138 135.379C103.145 135.266 103.142 135.412 103.145 135.299C103.149 135.166 103.145 135.032 103.145 134.899L103.145 134.259L103.145 132.258L103.145 126.134C98.189 126.384 93.756 128.026 91.515 131.965C89.283 127.977 84.83 126.315 79.845 126.064L79.845 135.304L81.265 136.245C84.525 138.405 81.025 140.535 78.345 141.735L78.345 135.485L78.345 102.865C78.345 101.365 78.225 99.815 78.345 98.315C78.865 91.725 84.905 91.395 90.355 91.405L90.355 89.145C90.355 89.145 90.355 89.105 90.345 89.085C90.345 89.065 90.355 89.045 90.355 89.025L90.355 86.765C84.905 86.785 78.865 86.455 78.345 79.855C78.225 78.355 78.345 76.805 78.345 75.305L78.345 42.685L78.345 36.435C81.025 37.635 84.525 39.765 81.265 41.925L79.845 42.866L79.845 52.106C84.801 51.856 89.234 50.214 91.475 46.275C93.707 50.263 98.16 51.925 103.145 52.176L103.145 42.936ZM58.975 142.12C60.902 141.07 62.755 140.15 64.763 139.316C65.025 139.208 65.195 138.953 65.195 138.67L65.195 129.469C65.195 129.24 65.082 129.025 64.893 128.894C64.705 128.763 64.464 128.733 64.249 128.814C58.517 130.97 53.332 133.845 48.367 137.291C48.179 137.422 48.067 137.636 48.066 137.865C48.066 138.094 48.177 138.308 48.365 138.44C48.401 138.465 48.437 138.49 48.474 138.515C49.773 139.405 51.211 140.081 52.686 140.625C54.05 141.128 55.454 141.519 56.87 141.848C57.039 141.887 57.208 141.925 57.377 141.963C57.455 141.98 57.533 142 57.612 142.014C57.647 142.02 57.656 142.019 57.692 142.022C57.745 142.027 57.798 142.035 57.85 142.046C57.954 142.068 58.058 142.094 58.162 142.118C58.272 142.142 58.383 142.167 58.493 142.19C58.657 142.225 58.828 142.201 58.975 142.12Z";
  const RING_D = "M34.44 126.04L34.44 126.04C52.03 106.79 44.56 91.97 34.95 89.13C44.57 86.29 52.03 71.48 34.44 52.22L34.44 52.22C31.88 49.77 29.53 47.75 26.42 45.98C18.84 41.47 10.12 38.5 1.39 36.76C1.02 36.69 0.64 36.65 0.27 36.65L-0.27 36.65C-0.65 36.65 -1.02 36.69 -1.39 36.76C-10.12 38.5 -18.84 41.47 -26.42 45.98C-29.53 47.74 -31.88 49.76 -34.44 52.22L-34.44 52.22C-52.03 71.47 -44.56 86.29 -34.95 89.13C-44.57 91.97 -52.03 106.78 -34.44 126.04L-34.44 126.04C-31.88 128.49 -29.53 130.51 -26.42 132.28C-18.81 136.8 -10.06 139.78 -1.3 141.51C-0.99 141.57 -0.67 141.6 -0.35 141.6L0.36 141.6C0.68 141.6 1 141.57 1.31 141.51C10.07 139.78 18.82 136.8 26.43 132.28C29.54 130.52 31.89 128.5 34.45 126.04L34.44 126.04ZM29.494 114.62C24.663 72.367 57.977 120.409 -0.01 131.71C-57.997 120.409 -24.683 72.367 -29.514 114.62C-29.073 115.238 -28.606 115.837 -28.111 116.413C-26.312 118.508 -24.189 120.302 -21.906 121.848C-15.988 101.189 -21.341 91.338 -28.38 89.13C-21.341 86.913 -15.989 77.061 -21.906 56.412C-24.189 57.958 -26.312 59.752 -28.111 61.847C-28.606 62.423 -29.073 63.022 -29.514 63.64C-24.683 105.893 -57.997 57.851 -0.01 46.55C57.977 57.851 24.663 105.893 29.494 63.64C29.053 63.022 28.586 62.423 28.091 61.847C26.292 59.752 24.169 57.958 21.886 56.412C15.968 77.071 21.321 86.922 28.36 89.13C21.321 91.347 15.969 101.199 21.886 121.848C24.169 120.302 26.292 118.508 28.091 116.413C28.586 115.837 29.053 115.238 29.494 114.62Z";
  const MARGIN = 10;   // CSS px of extra pattern past each edge, so the water never pulls in a blank border

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const VERT = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FRAG = [
    'precision highp float;',
    'uniform sampler2D u_tex;',
    'uniform vec2 u_view;',     // viewport, CSS px
    'uniform vec2 u_tex_css;',  // texture size, CSS px
    'uniform vec2 u_m;',        // mouse, CSS px
    'uniform float u_t, u_h, u_amp, u_local, u_margin;',
    'varying vec2 v;',
    // one long, slow swell: the surface slides a little along the direction the swell travels
    'vec2 swell(vec2 p, vec2 dir, float len, float period, float phase){',
    '  return dir * cos(dot(p, dir) / len * 6.2832 - u_t / period * 6.2832 + phase);',
    '}',
    'void main(){',
    '  vec2 p = v * u_view;',
    '  vec2 d = swell(p, normalize(vec2(1., .35)), 620., 8.0, 0.)',
    '         + swell(p, normalize(vec2(-.45, 1.)), 380., 6.1, 1.7) * .6',
    '         + swell(p, normalize(vec2(.8, -.6)), 240., 4.7, 4.1) * .28;',
    '  float r = distance(p, u_m);',
    '  float near = exp(-r * r / (2. * 300. * 300.));',
    // a faint ring leaving the mouse, as if a finger rested on the water
    '  vec2 out_ = r > .001 ? (p - u_m) / r : vec2(0.);',
    '  d += out_ * cos(r / 170. * 6.2832 - u_t / 3.6 * 6.2832) * near * .7;',
    '  float env = u_h * mix(1., near, u_local);',
    '  vec2 q = p + d * u_amp * env;',
    '  gl_FragColor = texture2D(u_tex, (q + u_margin) / u_tex_css);',
    '}'
  ].join('\n');

  class KitsLake {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.o = Object.assign({ fg: '#EA2B22', bg: '#161616', amount: 2.3, reach: 'cursor', links: 'fine', cell: 0 }, opts);
      this.mono = new Path2D(MONO_D);
      this.ring = new Path2D(RING_D);
      this.pattern = document.createElement('canvas');
      this.t = 0;                 // water clock, seconds. It only runs while the surface is moving.
      this.h = 0;                 // how awake the water is, 0 to 1
      this.want = 0;              // where h is heading
      this.mx = 0; this.my = 0;   // eased mouse
      this.tx = 0; this.ty = 0;   // real mouse
      this._raf = 0; this._last = 0;
      this.reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.gl = canvas.getContext('webgl', { alpha: false, antialias: false }) || null;
      if (this.gl) this._initGL(); else this.c2 = canvas.getContext('2d');

      const root = document.documentElement;
      this._move = e => { const r = this.canvas.getBoundingClientRect(); this.tx = e.clientX - r.left; this.ty = e.clientY - r.top; /* canvas scrolls with the page */ if (!this.want && !this.h) { this.mx = this.tx; this.my = this.ty; } this._wake(1); };
      this._leave = () => this._wake(0);
      this._up = e => { if (e.pointerType !== 'mouse') this._wake(0); };
      this._resize = () => { this.layout(); this.draw(); };
      root.addEventListener('pointermove', this._move, { passive: true });
      root.addEventListener('pointerdown', this._move, { passive: true });
      root.addEventListener('pointerleave', this._leave);
      window.addEventListener('pointerup', this._up, { passive: true });
      window.addEventListener('pointercancel', this._up, { passive: true });
      window.addEventListener('blur', this._leave);
      window.addEventListener('resize', this._resize);
      canvas.addEventListener('webglcontextrestored', () => { this._initGL(); this.layout(); this.draw(); });
      canvas.addEventListener('webglcontextlost', e => e.preventDefault());

      this.layout();
      this.draw();
    }

    set(opts) { Object.assign(this.o, opts); this.layout(); this.draw(); }

    _initGL() {
      const gl = this.gl;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { this.gl = null; return; }
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, 'a');
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      ['u_view', 'u_tex_css', 'u_m', 'u_t', 'u_h', 'u_amp', 'u_local', 'u_margin'].forEach(n => { this.u[n] = gl.getUniformLocation(prog, n); });
      this.tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }

    /* Draw the whole pattern once, on whole device pixels, a little larger than the screen. */
    layout() {
      const dpr = this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = this.vw = this.canvas.clientWidth || window.innerWidth;
      const vh = this.vh = this.canvas.clientHeight || window.innerHeight;
      const W = Math.max(1, Math.round(vw * dpr)), H = Math.max(1, Math.round(vh * dpr));
      if (this.canvas.width !== W) this.canvas.width = W;
      if (this.canvas.height !== H) this.canvas.height = H;
      const M = Math.round(MARGIN * dpr);
      const cellCss = this.o.cell || (this.o.links === 'large' ? clamp(vw / 9, 104, 190) : clamp(vw / 13, 78, 140));
      const cw = Math.round(cellCss * dpr), ch = Math.round(cw * TILE_H / TILE_W);
      const sx = cw / TILE_W, sy = ch / TILE_H;
      const cols = Math.ceil(W / cw) + 2, rows = Math.ceil(H / ch) + 2;
      const x0 = M + Math.round((W - cols * cw) / 2), y0 = M + Math.round((H - rows * ch) / 2);
      const p = this.pattern;
      p.width = W + 2 * M; p.height = H + 2 * M;
      const c = p.getContext('2d');
      c.fillStyle = this.o.bg;
      c.fillRect(0, 0, p.width, p.height);
      c.fillStyle = this.o.fg;
      for (let r = 0; r < rows; r++) {
        for (let k = 0; k <= cols; k++) {
          c.setTransform(sx, 0, 0, sy, x0 + k * cw, y0 + r * ch);
          c.fill(this.ring);
          if (k < cols) c.fill(this.mono);
        }
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      this.M = M;
      if (this.gl) {
        const gl = this.gl;
        gl.viewport(0, 0, W, H);
        gl.bindTexture(gl.TEXTURE_2D, this.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p);
      }
    }

    draw() {
      if (!this.gl) {            // no WebGL: the pattern simply sits still
        this.c2.setTransform(1, 0, 0, 1, 0, 0);
        this.c2.drawImage(this.pattern, -this.M, -this.M);
        return;
      }
      const gl = this.gl, u = this.u, dpr = this.dpr;
      gl.uniform2f(u.u_view, this.vw, this.vh);
      gl.uniform2f(u.u_tex_css, this.pattern.width / dpr, this.pattern.height / dpr);
      gl.uniform2f(u.u_m, this.mx, this.my);
      gl.uniform1f(u.u_t, this.t);
      gl.uniform1f(u.u_h, this.h * this.h * (3 - 2 * this.h));
      gl.uniform1f(u.u_amp, this.o.amount);
      gl.uniform1f(u.u_local, this.o.reach === 'cursor' ? 1 : 0);
      gl.uniform1f(u.u_margin, this.M / dpr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    _wake(want) {
      if (this.reduced || !this.gl) return;
      this.want = want;
      if (this._raf) return;
      this._last = performance.now();
      const step = now => {
        const dt = Math.min(.05, (now - this._last) / 1000);
        this._last = now;
        this.t += dt;
        // the water wakes over about a second and takes longer to settle
        const rate = this.want > this.h ? 1.1 : .55;
        this.h = clamp(this.h + Math.sign(this.want - this.h) * dt * rate, 0, 1);
        const follow = 1 - Math.exp(-dt * 2.2);
        this.mx += (this.tx - this.mx) * follow;
        this.my += (this.ty - this.my) * follow;
        this.draw();
        if (this.h <= 0 && !this.want) { this._raf = 0; return; }   // fully still again: stop drawing
        this._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    }

    destroy() {
      if (this._raf) cancelAnimationFrame(this._raf);
      const root = document.documentElement;
      root.removeEventListener('pointermove', this._move);
      root.removeEventListener('pointerdown', this._move);
      root.removeEventListener('pointerleave', this._leave);
      window.removeEventListener('pointerup', this._up);
      window.removeEventListener('pointercancel', this._up);
      window.removeEventListener('blur', this._leave);
      window.removeEventListener('resize', this._resize);
    }
  }

  window.KitsLake = KitsLake;
})();
