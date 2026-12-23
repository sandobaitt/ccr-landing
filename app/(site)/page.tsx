import { Hero } from "@/components/Hero";
import { NextRetreat } from "@/components/NextRetreat";
import { Pillars } from "@/components/Pillars";
import { Communities } from "@/components/Communities";
import { SaintsGrid } from "@/components/SaintsGrid";
import { NewsGrid } from "@/components/NewsGrid";
import { DailyGospel } from "@/components/DailyGospel";
import { Donations } from "@/components/Donations";
import { getDailyGospel } from "@/lib/gospel";
import { getRetreatStatus } from "@/lib/retreat";
import { client } from '@/sanity/lib/client';
import {
  newsQuery,
  communitiesQuery,
  retreatQuery,
  saintsQuery,
  pillarsQuery,
  suppliesQuery,
  coordinatorsQuery
} from '@/sanity/lib/queries';
import {
  newsItems as fallbackNews,
  communities as fallbackCommunities,
  nextRetreat as fallbackRetreat,
  saints as fallbackSaints,
  supplyItems as fallbackSupplies,
  coordinators as fallbackCoordinators
} from '@/data/content';

export const revalidate = 60; // Revalida cada minuto en los datos de Sanity

// Pilares de respaldo para cuando la Sanity esté vacía durante la carga inicial
const fallbackPillars = [
  {
    icon: 'Heart',
    title: 'Piedad',
    description: 'Orientar toda nuestra vida a Dios. Es la verdadera vida de la Gracia consciente, creciente y compartida con amor.',
    gradient: 'from-rose-100 via-orange-100 to-rose-100',
    iconBg: 'bg-rose-200 text-rose-700'
  },
  {
    icon: 'BookOpen',
    title: 'Estudio',
    description: 'Nadie ama lo que no conoce. Es la formación constante para conocer, entender y acercarnos cada vez más a Dios.',
    gradient: 'from-fuchsia-100 via-purple-100 to-fuchsia-100',
    iconBg: 'bg-fuchsia-200 text-fuchsia-700'
  },
  {
    icon: 'Handshake',
    title: 'Acción',
    description: 'Basada en la piedad y orientada por el estudio. Es salir al encuentro del prójimo y ser testimonios vivos del amor de Dios.',
    gradient: 'from-blue-100 via-cyan-100 to-blue-100',
    iconBg: 'bg-cyan-200 text-cyan-700'
  },
];

export default async function Home() {
  const [
    dailyGospel,
    sanityNews,
    sanityCommunities,
    sanityRetreat,
    sanitySaints,
    sanityPillars,
    sanitySupplies,
    sanityCoordinators,
  ] = await Promise.all([
    getDailyGospel(),
    client.fetch(newsQuery),
    client.fetch(communitiesQuery),
    client.fetch(retreatQuery),
    client.fetch(saintsQuery),
    client.fetch(pillarsQuery),
    client.fetch(suppliesQuery),
    client.fetch(coordinatorsQuery),
  ]);

  // Volver a datos estaticos si Sanity esta vacio
  const activeNews = sanityNews?.length > 0 ? sanityNews : fallbackNews;
  const activeCommunities = sanityCommunities?.length > 0 ? sanityCommunities : fallbackCommunities;
  const retreat = sanityRetreat || fallbackRetreat;
  const activeSaints = sanitySaints?.length > 0 ? sanitySaints : fallbackSaints;
  const activePillars = sanityPillars?.length > 0 ? sanityPillars : fallbackPillars;
  const activeSupplies = sanitySupplies?.length > 0 ? sanitySupplies : fallbackSupplies;
  const activeCoordinators = sanityCoordinators?.length > 0 ? sanityCoordinators : fallbackCoordinators;

  // Si la fecha ya pasó, las inscripciones se muestran cerradas aunque en Sanity sigan abiertas
  const retreatStatus = getRetreatStatus(retreat);
  const activeRetreat = { ...retreat, open: retreatStatus === 'open' };

  return (
    <>
      <Hero retreatInfo={activeRetreat} />
      <NextRetreat retreatInfo={activeRetreat} status={retreatStatus} />
      <Pillars pillars={activePillars} />
      <Communities communities={activeCommunities} />
      <SaintsGrid saints={activeSaints} />
      <NewsGrid newsItems={activeNews} />
      <DailyGospel gospel={dailyGospel} />
      <Donations supplies={activeSupplies} coordinators={activeCoordinators} />
    </>
  );
}
