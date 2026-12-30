import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import LogoLoop from './components/LogoLoop';
import { SiHtml5, SiJavascript, SiPhp, SiLaravel, SiMysql, SiGit, SiXampp, SiAnthropic, SiBlender } from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { RiOpenaiFill } from 'react-icons/ri';

const items = [
  ['HTML', SiHtml5, '#e34f26'], ['CSS', FaCss3Alt, '#1572b6'],
  ['JavaScript', SiJavascript, '#c49a00'], ['PHP', SiPhp, '#777bb4'],
  ['Laravel', SiLaravel, '#ff493b'], ['MySQL', SiMysql, '#1685a8'],
  ['VS Code', VscVscode, '#1685c8'], ['Git', SiGit, '#f05032'],
  ['XAMPP', SiXampp, '#fb8e2a'], ['Claude AI', SiAnthropic, '#c9866b'],
  ['ChatGPT', RiOpenaiFill, '#249b70'], ['Blender', SiBlender, '#f58b32'],
  ['Higgsfield', null, '#8965cf']
];
const logos = items.map(([title, Icon, hoverColor]) => ({
  title, hoverColor, node: Icon ? <Icon /> : <b style={{ fontSize: '.9em' }}>H</b>
}));

const target = document.querySelector('[data-skill-logo-loop]');
if (target) portfolioRoot(target).render(
  <div className="skills-loop-wrap">
    <LogoLoop logos={logos} speed={140} direction="left" logoHeight={52}
      gap={48} hoverSpeed={0} scaleOnHover labels="hover" fadeOut
      fadeOutWidth={.08} draggable intro ariaLabel="Technologies et outils" />
  </div>
);
