import React from 'react';
import TopSection from './components/TopSection.jsx';
import NavBar from './components/NavBar.jsx';
import ContentSection from './components/ContentSection.jsx';
import ArticleOne from './components/ArticleOne.jsx';
import ArticleTwo from './components/ArticleTwo.jsx';
import AsideBar from './components/AsideBar.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="app">
      <TopSection />
      <NavBar />
      <main className="layout">
        <ContentSection>
          <ArticleOne />
          <ArticleTwo />
        </ContentSection>
        <AsideBar />
      </main>
      <Footer />
    </div>
  );
}

