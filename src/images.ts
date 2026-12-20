import heroBgImg from './assets/images/hero_waterproofing_terrace_1797735433853.jpg';
import heroCardImg from './assets/images/hero_banner_clean_1797746886023.jpg';
import terraceAfterImg from './assets/images/terrace_after_coated_1797735436610.jpg';
import terraceBeforeImg from './assets/images/terrace_before_damage_1797735435333.jpg';
import marbleFlooringImg from './assets/images/marble_flooring_polish_1797735437497.jpg';
import sumpTankImg from './assets/images/sump_tank_waterproofing_1797735437259.jpg';
import exteriorElevationImg from './assets/images/exterior_elevation_work_1797735439036.jpg';

export {
  heroBgImg,
  heroCardImg,
  terraceAfterImg,
  terraceBeforeImg,
  marbleFlooringImg,
  sumpTankImg,
  exteriorElevationImg,
};

export const IMAGE_MAP: Record<string, string> = {
  'hero-bg-img': heroBgImg,
  'hero-card-img': heroCardImg,
  'compare-after-img': terraceAfterImg,
  'compare-before-img': terraceBeforeImg,
  'gallery-marble-img': marbleFlooringImg,
  'gallery-sump-img': sumpTankImg,
  'gallery-elevation-img': exteriorElevationImg,
};

function applyBundledImages(): void {
  for (const [id, src] of Object.entries(IMAGE_MAP)) {
    const img = document.getElementById(id) as HTMLImageElement | null;
    if (!img) continue;
    img.parentElement?.classList.remove('img-failed');
    img.src = src;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyBundledImages);
} else {
  applyBundledImages();
}
