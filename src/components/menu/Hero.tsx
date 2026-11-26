import { useScrollToSection } from '../../hooks';
import type { PublicMenu } from '../../data/menu';
import { toPersianDigits } from '../../lib/format';
import { ItemImage } from '../ui/ItemImage';
import { Icon } from '../ui/Icon';

export function Hero({ menu, showPhotos }: { menu?: PublicMenu; showPhotos: boolean }) {
  const scrollTo = useScrollToSection();
  const firstCategory = menu?.categories[0];

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <span className="hero__eyebrow">
            <Icon name="cup" size={14} strokeWidth={2} />
            نسخه آزمایشی · منوی نمونه
          </span>

          <h1 className="hero__title">
         مسیر را
            <br />
          قبل رسیدن<br/> به مقصد <em>زیبا کنیم... </em>
          </h1>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--ghost"
              disabled={!firstCategory}
              onClick={() => firstCategory && scrollTo(firstCategory.id)}
            >
              دیدن منو
              <Icon name="arrow-left" size={17} />
            </button>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <span className="hero__meta-value">{toPersianDigits(menu?.products.length ?? 0)}</span>
              <span className="hero__meta-label">آیتم در منو</span>
            </div>
            <div className="hero__meta-item">
              <span className="hero__meta-value">{toPersianDigits(menu?.categories.length ?? 0)}</span>
              <span className="hero__meta-label">دسته‌بندی</span>
            </div>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__art-main">
            <ItemImage
              src={showPhotos ? `${import.meta.env.BASE_URL}photos/latte.webp` : ''}
              alt="لاته با طرح روی شیر"
              emoji=""
            />
          </div>
          <div className="hero__art-small">
            <ItemImage
              src={showPhotos ? `${import.meta.env.BASE_URL}photos/iced.webp` : ''}
              alt="آیس لاته با یخ"
              emoji="☕"
            />
          </div>
          <div className="hero__stamp" aria-hidden="true">
            <ItemImage
              src={showPhotos ? `${import.meta.env.BASE_URL}photos/cake.webp` : ''}
              alt="کیک تازه"
              emoji=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
