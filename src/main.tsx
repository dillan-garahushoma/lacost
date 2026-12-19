import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { ServicePage } from '@/pages/ServicePage';
import { ServicesPage } from '@/pages/Services';
import { QuotePage } from '@/pages/Quote';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';
import { NotFound } from '@/pages/NotFound';
import { Privacy } from '@/pages/Privacy';
import '@fontsource-variable/manrope';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Application root is missing.');
createRoot(root).render(<StrictMode><ErrorBoundary><BrowserRouter><Routes><Route element={<Layout />}>
  <Route index element={<Home />} /><Route path="services" element={<ServicesPage />} /><Route path="services/:id" element={<ServicePage />} />
  <Route path="quote" element={<QuotePage />}/><Route path="about" element={<About />}/>
  <Route path="contact" element={<Contact />}/><Route path="privacy" element={<Privacy />}/>
  <Route path="*" element={<NotFound />}/>
</Route></Routes></BrowserRouter></ErrorBoundary></StrictMode>);
