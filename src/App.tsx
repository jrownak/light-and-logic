import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CfmProvider } from './context/CfmContext';
import { Layout, PageRoute } from './components/Layout';
import type { LabId } from './data/curriculum';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LabsPage } from './pages/LabsPage';
import { FrameworkPage } from './pages/FrameworkPage';
import { ThemeLabPage } from './pages/ThemeLabPage';
import { GuidePage } from './pages/GuidePage';

const VALID_PAGES: PageRoute[] = ['home', 'roadmap', 'labs', 'framework', 'theme-lab', 'guide'];
const VALID_LABS: LabId[] = ['binary', 'logic', 'entropy', 'truth-audit'];

function parseHash(): { page: PageRoute; lab: LabId } {
  const raw = window.location.hash.replace(/^#/, '');
  const [pagePart, labPart] = raw.split('/');
  const page = VALID_PAGES.includes(pagePart as PageRoute) ? (pagePart as PageRoute) : 'home';
  const lab = VALID_LABS.includes(labPart as LabId) ? (labPart as LabId) : 'binary';
  return { page, lab };
}

export function App() {
  const initial = parseHash();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [activeLab, setActiveLab] = useState<LabId>(initial.lab);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setCurrentPage(parsed.page);
      if (parsed.page === 'labs') {
        setActiveLab(parsed.lab);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, labId?: LabId) => {
    setCurrentPage(page);
    if (labId) {
      setActiveLab(labId);
      window.location.hash = `#${page}/${labId}`;
    } else {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLab = (labId: LabId) => {
    setActiveLab(labId);
    window.location.hash = `#labs/${labId}`;
  };

  return (
    <ThemeProvider>
      <CfmProvider>
        <Layout currentPage={currentPage} onNavigate={(p) => handleNavigate(p)}>
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'roadmap' && <RoadmapPage onNavigate={handleNavigate} />}
          {currentPage === 'labs' && (
            <LabsPage activeLab={activeLab} onSelectLab={handleSelectLab} />
          )}
          {currentPage === 'framework' && <FrameworkPage />}
          {currentPage === 'theme-lab' && <ThemeLabPage />}
          {currentPage === 'guide' && <GuidePage />}
        </Layout>
      </CfmProvider>
    </ThemeProvider>
  );
}
