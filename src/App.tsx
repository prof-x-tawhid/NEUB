/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { DEPARTMENTS, NEWS_ITEMS, NOTICES, PROGRAMS } from './data/universityData';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { CampusLifePage } from './pages/CampusLifePage';
import { ContactPage } from './pages/ContactPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { HomePage } from './pages/HomePage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { NoticeDetailPage } from './pages/NoticeDetailPage';
import { NoticesPage } from './pages/NoticesPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { ResearchPage } from './pages/ResearchPage';
import { RouteState } from './types/navigation';

const ABOUT_SECTIONS = new Set([
  'overview',
  'vision-mission',
  'vice-chancellor',
  'administration',
  'governing-bodies',
  'campus-facilities',
]);

const ACADEMICS_SECTIONS = new Set([
  'faculties',
  'departments',
  'undergraduate',
  'postgraduate',
  'calendar',
  'syllabus',
]);

const ADMISSION_SECTIONS = new Set([
  'why-neub',
  'requirements',
  'programs-fees',
  'scholarships',
  'how-to-apply',
]);

function parseHashToRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };

  const parts = raw.split('/').filter(Boolean);
  const [root, second, third] = parts;

  if (root === 'about') {
    const sub = second || 'overview';
    if (!ABOUT_SECTIONS.has(sub) || parts.length > 2) {
      return { page: 'not-found', slug: `#/${raw}` };
    }
    return { page: 'about', subSection: sub };
  }

  if (root === 'academics') {
    if (second === 'departments' && third && parts.length === 3) {
      const exists = DEPARTMENTS.some((d) => d.slug === third);
      return exists
        ? { page: 'department-detail', slug: third }
        : { page: 'not-found', slug: `#/${raw}` };
    }
    if (second === 'programs' && third && parts.length === 3) {
      const exists = PROGRAMS.some((p) => p.slug === third);
      return exists
        ? { page: 'program-detail', slug: third }
        : { page: 'not-found', slug: `#/${raw}` };
    }
    const sub = second || 'faculties';
    if (!ACADEMICS_SECTIONS.has(sub) || parts.length > 2) {
      return { page: 'not-found', slug: `#/${raw}` };
    }
    return { page: 'academics', subSection: sub };
  }

  if (root === 'admission') {
    const sub = second || 'why-neub';
    if (!ADMISSION_SECTIONS.has(sub) || parts.length > 2) {
      return { page: 'not-found', slug: `#/${raw}` };
    }
    return { page: 'admission', subSection: sub };
  }

  if (root === 'research' && parts.length === 1) return { page: 'research' };
  if (root === 'campus-life' && parts.length === 1) return { page: 'campus-life' };

  if (root === 'news') {
    if (!second) return { page: 'news' };
    if (parts.length > 2) return { page: 'not-found', slug: `#/${raw}` };
    const exists = NEWS_ITEMS.some((n) => n.id === second);
    return exists ? { page: 'news-detail', slug: second } : { page: 'not-found', slug: `#/${raw}` };
  }

  if (root === 'notices') {
    if (!second) return { page: 'notices' };
    if (parts.length > 2) return { page: 'not-found', slug: `#/${raw}` };
    const exists = NOTICES.some((n) => n.id === second);
    return exists
      ? { page: 'notice-detail', slug: second }
      : { page: 'not-found', slug: `#/${raw}` };
  }

  if (root === 'contact' && parts.length === 1) return { page: 'contact' };

  return { page: 'not-found', slug: `#/${raw}` };
}

function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return `#/about/${route.subSection || 'overview'}`;
    case 'academics':
      return `#/academics/${route.subSection || 'faculties'}`;
    case 'department-detail':
      return `#/academics/departments/${route.slug || ''}`;
    case 'program-detail':
      return `#/academics/programs/${route.slug || ''}`;
    case 'admission':
      return `#/admission/${route.subSection || 'why-neub'}`;
    case 'research':
      return '#/research';
    case 'campus-life':
      return '#/campus-life';
    case 'news':
      return '#/news';
    case 'news-detail':
      return `#/news/${route.slug || ''}`;
    case 'notices':
      return '#/notices';
    case 'notice-detail':
      return `#/notices/${route.slug || ''}`;
    case 'contact':
      return '#/contact';
    case 'not-found':
      return route.slug || '#/404';
  }
}

function getSeoMetadata(route: RouteState): { title: string; description: string } {
  const suffix = 'North East University Bangladesh (NEUB) — Sylhet';
  switch (route.page) {
    case 'home':
      return {
        title: `North East University Bangladesh (NEUB) | Education with Innovation — Sylhet`,
        description:
          'North East University Bangladesh (NEUB), established in 2012 in Telihaor, Sheikhghat, Sylhet. Explore academic schools, departments, admissions, and campus life.',
      };
    case 'about':
      return {
        title: `About NEUB | ${suffix}`,
        description:
          'Overview, Vision & Mission, Office of the Vice-Chancellor, Administration, Board of Trustees, and Campus Facilities at NEUB Sylhet.',
      };
    case 'academics':
      return {
        title: `Academics & Programs | ${suffix}`,
        description:
          'Explore five academic schools, six departments, undergraduate and postgraduate degree tracks, academic calendar, and downloadable syllabus outlines at NEUB.',
      };
    case 'department-detail': {
      const dept = DEPARTMENTS.find((d) => d.slug === route.slug);
      return {
        title: `${dept ? dept.name : 'Department'} | ${suffix}`,
        description: dept ? dept.overview : 'Academic department profile at NEUB Sylhet.',
      };
    }
    case 'program-detail': {
      const prog = PROGRAMS.find((p) => p.slug === route.slug);
      return {
        title: `${prog ? prog.title : 'Program'} | ${suffix}`,
        description: prog
          ? `${prog.title} (${prog.level}) at ${prog.departmentName}, NEUB Sylhet.`
          : 'Academic degree program at NEUB Sylhet.',
      };
    }
    case 'admission':
      return {
        title: `Admissions & Waivers | ${suffix}`,
        description:
          'Undergraduate and postgraduate admission eligibility, required documents, tuition waiver guidelines (30%–100%), and link to the official NEUB admission portal.',
      };
    case 'research':
      return {
        title: `Research & Central Library | ${suffix}`,
        description:
          'NEUB Central Library access, Core i5/i7 computing and robotics laboratories, and downloadable academic resources.',
      };
    case 'campus-life':
      return {
        title: `Campus Life & Student Clubs | ${suffix}`,
        description:
          'Discover student clubs, debating, cultural activities, social services, and student musical ensemble Cosmic Ray at NEUB.',
      };
    case 'news':
      return {
        title: `Institutional Profiles & News | ${suffix}`,
        description:
          'Institutional profiles, departmental spotlights, and clearly labeled editable news templates for NEUB Sylhet.',
      };
    case 'news-detail': {
      const article = NEWS_ITEMS.find((n) => n.id === route.slug);
      return {
        title: `${article ? article.title : 'Article'} | ${suffix}`,
        description: article ? article.excerpt : 'NEUB institutional feature.',
      };
    }
    case 'notices':
      return {
        title: `Notices Archive | ${suffix}`,
        description:
          'Verified university reference guides and clearly separated editable circular templates at NEUB Sylhet.',
      };
    case 'notice-detail': {
      const notice = NOTICES.find((n) => n.id === route.slug);
      return {
        title: `${notice ? notice.title : 'Notice'} | ${suffix}`,
        description: notice ? notice.summary : 'University notice reference.',
      };
    }
    case 'contact':
      return {
        title: `Contact & Campus Map | ${suffix}`,
        description:
          'Visit NEUB at Telihaor, Sheikhghat, Sylhet-3100. View interactive campus landmarks, telephone contacts, and email inquiry preparation.',
      };
    case 'not-found':
      return {
        title: `404 Page Not Found | ${suffix}`,
        description: 'The requested page or resource could not be found on the NEUB portal.',
      };
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute());
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = getSeoMetadata(route);
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  const navigate = (nextRoute: RouteState) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage subSection={route.subSection} onNavigate={navigate} />;
      case 'academics':
        return <AcademicsPage subSection={route.subSection} onNavigate={navigate} />;
      case 'department-detail':
        return (
          <DepartmentDetailPage
            slug={route.slug || ''}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        );
      case 'program-detail':
        return (
          <ProgramDetailPage
            slug={route.slug || ''}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        );
      case 'admission':
        return <AdmissionPage subSection={route.subSection} onNavigate={navigate} />;
      case 'research':
        return <ResearchPage onNavigate={navigate} />;
      case 'campus-life':
        return <CampusLifePage onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'news-detail':
        return (
          <NewsDetailPage
            slug={route.slug || ''}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        );
      case 'notices':
        return <NoticesPage onNavigate={navigate} />;
      case 'notice-detail':
        return (
          <NoticeDetailPage
            slug={route.slug || ''}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        );
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'not-found':
        return (
          <NotFoundPage
            requestedPath={route.slug}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1F3A] focus:text-white focus:rounded-md focus:text-xs focus:font-semibold focus:outline-2 focus:outline-[#D8B44A]"
        >
          Skip to main content
        </a>

        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />
        <BackToTop />
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
        />
      </div>
    </ErrorBoundary>
  );
}
