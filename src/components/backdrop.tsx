import logo from '@/assets/incored-logo.png.asset.json';

/** The moving navy canvas behind every page: soft glows, a faint drawing grid and paper grain. */
export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="bd-glow a" />
      <span className="bd-glow b" />
      <span className="bd-glow c" />
      <span className="bd-grid" />
      <span className="bd-pointer" />
      <span className="bd-grain" />
      <span className="bd-mark"><img src={logo.url} alt="" width={820} height={422} /></span>
    </div>
  );
}
