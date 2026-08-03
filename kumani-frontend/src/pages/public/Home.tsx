import { Link as RouterLink } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { HomeSection } from '../widgets/HomeSection';
import { ServiceGrid } from '../widgets/ServiceGrid';
import HomeStyles from './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <HomeSection />
      <ServiceGrid />
      <HomeStyles />
    </div>
  );
}