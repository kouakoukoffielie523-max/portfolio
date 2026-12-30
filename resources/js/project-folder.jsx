import React, { useEffect, useMemo, useState } from 'react';
import { portfolioRoot } from './portfolio-react-root';


function FolderProjects({ FolderFloat, titles, previews, onSelect }) {
  const [compact, setCompact] = useState(() => window.innerWidth <= 760);
  const [visible, setVisible] = useState(false);
  const stage = React.useRef(null);
  useEffect(() => {
    const media = matchMedia('(max-width: 760px)');
    const sync = () => setCompact(media.matches);
    media.addEventListener('change', sync);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)) : null;
    observer?.observe(stage.current);
    return () => { observer?.disconnect(); media.removeEventListener('change', sync); };
  }, []);
  const spread = compact ? Math.min(145, Math.max(95, window.innerWidth / 2 - 42)) : 300;
  const items = useMemo(() => titles.map((label, i) => ({ label, value: i })), [titles]);
  let rows = 1, used = 0;
  titles.forEach(title => {
    const width = Math.min(compact ? 210 : 250, 28 + title.length * 7);
    if (used && used + 12 + width > spread * 2) { rows++; used = 0; }
    used += (used ? 12 : 0) + width;
  });
  return <div ref={stage} className="project-folder-stage" style={{ '--folder-space': (80 + (rows - 1) * 52) + 'px' }}>
    <FolderFloat previews={previews} items={items} label="Mes projets" sublabel={titles.length ? titles.length + (titles.length > 1 ? ' projets' : ' projet') : 'Ouvrir le dossier'}
      trigger="click" physics={visible && titles.length > 0} onSelect={onSelect} width={compact ? 240 : 320}
      height={compact ? 170 : 220} spread={spread} lift={26} drift={.35}
      folderColor="#8ec5ef" frontColor="#a6d8ff" paperColor="#dcefff"
      itemColor="#e7f5ff" itemTextColor="#173a5d" labelColor="#123a5c" />
  </div>;
}

const target = document.querySelector('[data-project-folder]');
const grid = document.querySelector('#projets .projects-grid');
if (target && grid) {
  const cards = [...grid.querySelectorAll('.project-card')];
  const titles = cards.map(card => card.dataset.projectTitle);
  const projectPreviews = [...new Set(cards.map(card => card.querySelector('img')?.getAttribute('src')).filter(Boolean))];
  const previews = projectPreviews.slice(0, 3);
  const mount = () => import('./components/FolderFloat').then(({ default: FolderFloat }) => {

    const status = document.createElement('p');
    status.className = 'project-folder-status';
    status.setAttribute('aria-live', 'polite');
    status.textContent = 'Ouvre le dossier pour choisir un projet.';
    if (titles.length) target.after(status);
    const select = index => {
      cards.forEach((card, i) => { card.hidden = i !== index; });
      grid.hidden = false;
      status.textContent = 'Projet sélectionné : ' + titles[index];
    };
    portfolioRoot(target).render(<FolderProjects FolderFloat={FolderFloat} titles={titles} previews={previews} onSelect={select} />);
    if (titles.length) grid.hidden = true;
  }).catch(() => { /* Les fiches restent disponibles si le dossier ne charge pas. */ });
  mount();
}
