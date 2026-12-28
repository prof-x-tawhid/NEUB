/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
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
import { NoticeDetailPage } from './pages/NoticeDetailPage';
import { NoticesPage } from './pages/NoticesPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { ResearchPage } from './pages/ResearchPage';
import { RouteState } from './types/navigation';

function parseHashToRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };

  const parts = raw.split('/').filter(Boolean);
  const [root, second, third] = parts;

  if (root === 'about') return { page: 'about', subSection: second || 'overview' };
  if (root === 'academics') {
    if (second === 'departments' && third) {
      return { page: 'department-detail', slug: third };
    }
    if (second === 'programs' && third) {
      return { page: 'program-detail', slug: third };
    }
    return { page: 'academics', subSection: second || 'faculties' };
  }
  if (root === 'admission') return { page: 'admission', subSection: second || 'why-neub' };
  if (root === 'research') return { page: 'research' };
  if (root === 'campus-life') return { page: 'campus-life' };
  if (root === 'news') {
    return second ? { page: 'news-detail', slug: second } : { page: 'news' };
  }
  if (root === 'notices') {
    return second ? { page: 'notice-detail', slug: second } : { page: 'notices' };
  }
  if (root === 'contact') return { page: 'contact' };
  return { page: 'home' };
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
  }
}

function getSeoTitle(route: RouteState): string {
  const suffix = 'North East University Bangladesh (NEUB) — Sylhet';
  switch (route.page) {
    case 'home':
      return `North East University Bangladesh (NEUB) | Education with Innovation — Sylhet`;
    case 'about':
      return `About NEUB | ${suffix}`;
    case 'academics':
      return `Academics & Programs | ${suffix}`;
    case 'department-detail': {
      const dept = DEPARTMENTS.find((d) => d.slug === route.slug);
      return `${dept ? dept.name : 'Department'} | ${suffix}`;
    }
    case 'program-detail': {
      const prog = PROGRAMS.find((p) => p.slug === route.slug);
      return `${prog ? prog.title : 'Program'} | ${suffix}`;
    }
    case 'admission':
      return `Admissions & Waivers | ${suffix}`;
    case 'research':
      return `Research & Central Library | ${suffix}`;
    case 'campus-life':
      return `Campus Life & Student Clubs | ${suffix}`;
    case 'news':
      return `News & Events | ${suffix}`;
    case 'news-detail': {
      const article = NEWS_ITEMS.find((n) => n.id === route.slug);
      return `${article ? article.title : 'News'} | ${suffix}`;
    }
    case 'notices':
      return `Notices Archive | ${suffix}`;
    case 'notice-detail': {
      const notice = NOTICES.find((n) => n.id === route.slug);
      return `${notice ? notice.title : 'Notice'} | ${suffix}`;
    }
    case 'contact':
      return `Contact & Campus Map | ${suffix}`;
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
    document.title = getSeoTitle(route);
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
        return <DepartmentDetailPage slug={route.slug || ''} onNavigate={navigate} />;
      case 'program-detail':
        return <ProgramDetailPage slug={route.slug || ''} onNavigate={navigate} />;
      case 'admission':
        return <AdmissionPage subSection={route.subSection} onNavigate={navigate} />;
      case 'research':
        return <ResearchPage onNavigate={navigate} />;
      case 'campus-life':
        return <CampusLifePage onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'news-detail':
        return <NewsDetailPage slug={route.slug || ''} onNavigate={navigate} />;
      case 'notices':
        return <NoticesPage onNavigate={navigate} />;
      case 'notice-detail':
        return <NoticeDetailPage slug={route.slug || ''} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />
      <BackToTop />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
