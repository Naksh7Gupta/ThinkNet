import { Link } from 'react-router-dom';
import { allEpisodes, environmentFamilies } from '../../data/environments';
import { allResearchSeriesEpisodes } from '../../data/researchSeries';

export function Footer() {
  const totalUnifiedEpisodes = allEpisodes.length + allResearchSeriesEpisodes.length;
  return (
    <footer className="border-t border-white/[0.08] bg-[#07090E]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-3 space-y-4">
            <Link
              to="/"
              className="font-display text-base font-bold tracking-[0.14em] text-white"
            >
              THINKNET
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Researching Intelligence. Engineering the Future.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              A Universal AI Research, Engineering, Innovation &amp; Application Ecosystem built on
              one shared technical foundation.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Series, Episodes &amp; Environments
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/environments" className="hover:text-white transition-colors font-medium text-slate-300">
                  Unified Series &amp; Env Hub ({totalUnifiedEpisodes} Episodes)
                </Link>
              </li>
              <li>
                <Link to="/series/mythor" className="hover:text-white transition-colors">
                  MYTHOR · COMPANIONVERSE · ZERO2SYSTEM
                </Link>
              </li>
              <li>
                <Link to="/series/scaleforge" className="hover:text-white transition-colors">
                  SCALEFORGE · SILICONFORGE
                </Link>
              </li>
              {environmentFamilies.map((fam) => (
                <li key={fam.id}>
                  <Link
                    to={`/environments/${fam.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {fam.number}. {fam.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/episodes" className="hover:text-white transition-colors">
                  Universal Episode Engine
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Platform &amp; Infrastructure
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/domains" className="hover:text-white transition-colors">
                  10 AI Domains &amp; Architecture
                </Link>
              </li>
              <li>
                <Link to="/infrastructure" className="hover:text-white transition-colors">
                  Research Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/data-generator" className="hover:text-white transition-colors">
                  ThinkNet Data Generator
                </Link>
              </li>
              <li>
                <Link to="/agentic-ai" className="hover:text-white transition-colors">
                  15 Specialized Agents
                </Link>
              </li>
              <li>
                <Link to="/liio" className="hover:text-white transition-colors">
                  LIIO Observatory
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Safety, Solutions &amp; Research
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/safety" className="hover:text-white transition-colors">
                  Safety, Alignment &amp; Trust (15)
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Company &amp; Niche AI Solutions
                </Link>
              </li>
              <li>
                <Link to="/workspaces" className="hover:text-white transition-colors">
                  9 Professional Workspaces
                </Link>
              </li>
              <li>
                <Link to="/research" className="hover:text-white transition-colors">
                  Research Register &amp; Training
                </Link>
              </li>
              <li>
                <Link to="/research/evaluation" className="hover:text-white transition-colors">
                  17-Dim Evaluation &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About ThinkNet
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>ThinkNet Universal AI Research, Engineering, Innovation &amp; Application Ecosystem</span>
          <span>Researching Intelligence · Engineering the Future</span>
        </div>
      </div>
    </footer>
  );
}
