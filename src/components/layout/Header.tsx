import { Icon } from '../ui/Icon';

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label="کافه مسیر — ابتدای صفحه">
          <span className="brand__mark" aria-hidden="true"><Icon name="cup" size={20} /></span>
          <span className="brand__text">
            <span className="brand__name">کافه مسیر</span>
            <span className="brand__latin">Masir CAFÉ</span>
          </span>
        </a>
      </div>
    </header>
  );
}
