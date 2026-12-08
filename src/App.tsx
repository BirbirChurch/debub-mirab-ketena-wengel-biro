import React, { useCallback, useMemo, useState } from 'react';
import {
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Compass,
  Download,
  Flame,
  LayoutDashboard,
  Lock,
  Menu,
  Shield,
  Users,
  X,
} from 'lucide-react';
import type { AuthSession, NavSection, QuarterKey } from './types/mission';
import { useMissionStore } from './hooks/useMissionStore';
import { exportFullMissionWorkbook } from './utils/excelExport';
import { OfflineIndicator, PWAInstallButton } from './components/PWAComponents';
import { LoginGate } from './components/LoginGate';
import { OverviewDashboard } from './components/OverviewDashboard';
import { SouthwestZonePage } from './components/SouthwestZonePage';
import { FellowshipsPage } from './components/FellowshipsPage';
import { GospelMinistryPage } from './components/GospelMinistryPage';
import { SpiritualSectorPage } from './components/SpiritualSectorPage';
import { AdministrationPage } from './components/AdministrationPage';
import { MissionaryProfilesPage } from './components/MissionaryProfilesPage';
import { SuperAdminPage } from './components/SuperAdminPage';
import { LanguageSwitcher, useLanguage } from './i18n/LanguageContext';
import {
  SECTION_LABELS_BY_LANG,
  SECTION_SHORT_LABELS_BY_LANG,
  t,
  txData,
} from './i18n/translations';
import { ReportEntryModal } from './components/ReportEntryModal';
import { MissionGeminiChatDrawer } from './components/MissionGeminiChatDrawer';

const NAV_CONFIG: Array<{
  id: NavSection;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'zone', icon: Compass },
  { id: 'fellowships', icon: Building2 },
  { id: 'gospel', icon: Flame },
  { id: 'spiritual', icon: BookOpen },
  { id: 'admin', icon: Briefcase },
  { id: 'missionaries', icon: Users },
  { id: 'superadmin', icon: Shield },
];

export default function App() {
  const { lang } = useLanguage();
  // Session token held strictly in JS memory (never localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);

  const [chatOpen, setChatOpen] = useState(false);

  const handleLockApp = useCallback(() => {
    setChatOpen(false);
    setAuthToken(null);
    setAuthSession(null);
  }, []);

  const {
    data,
    isSaving,
    selectedYear,
    setSelectedYear,
    addYear,
    addFellowship,
    updateFellowship,
    deleteFellowship,
    addMissionary,
    updateMissionary,
    deleteMissionary,
    upsertMissionaryQuarter,
    deleteReport,
    addPlantingStation,
    promoteStationToChurch,
    updatePlantingStation,
    deletePlantingStation,
    resetToDefaults,
  } = useMissionStore(authToken, handleLockApp);

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusedMissionaryId, setFocusedMissionaryId] = useState<string | null>(
    data.missionaries[0]?.id || null
  );
  const [focusedFellowshipId, setFocusedFellowshipId] = useState<string | null>(
    data.fellowships[0]?.id || null
  );
  const [reportModalState, setReportModalState] = useState<{
    isOpen: boolean;
    missionaryId?: string;
    quarter?: QuarterKey;
  }>({ isOpen: false });

  // Scoped data when logged in as a specific Fellowship
  const scopedFellowshipId =
    authSession && authSession.role !== 'super_admin'
      ? authSession.fellowshipId
      : undefined;

  const scopedData = useMemo(() => {
    if (!scopedFellowshipId) return data;
    const fellowships = data.fellowships.filter((f) => f.id === scopedFellowshipId);
    const missionaries = data.missionaries.filter(
      (m) => m.sendingFellowshipId === scopedFellowshipId
    );
    const misIds = new Set(missionaries.map((m) => m.id));
    const reports = data.reports.filter((r) => misIds.has(r.missionaryId));
    const plantingStations = data.plantingStations.filter(
      (s) => s.fellowshipId === scopedFellowshipId
    );
    return {
      ...data,
      fellowships,
      missionaries,
      reports,
      plantingStations,
    };
  }, [data, scopedFellowshipId]);

  const navItems = useMemo(
    () =>
      NAV_CONFIG.map((item) => ({
        ...item,
        label: SECTION_LABELS_BY_LANG[lang][item.id],
        shortLabel: SECTION_SHORT_LABELS_BY_LANG[lang][item.id],
      })),
    [lang]
  );

  const visibleNavItems = useMemo(() => {
    if (!authSession) return [];
    return navItems.filter((item) => {
      if (item.id === 'superadmin') return authSession.role === 'super_admin';
      if (authSession.fellowshipId) {
        return (
          item.id === 'fellowships' ||
          authSession.allowedSections.includes(item.id)
        );
      }
      return (
        authSession.role === 'super_admin' ||
        authSession.allowedSections.includes(item.id)
      );
    });
  }, [authSession, navItems]);

  const handleAuthenticated = (token: string, session: AuthSession) => {
    setAuthToken(token);
    setAuthSession(session);
    if (session.portalType === 'fellowship' || session.fellowshipId) {
      if (session.fellowshipId) {
        setFocusedFellowshipId(session.fellowshipId);
      }
      setActiveSection('fellowships');
      return;
    }
    if (session.portalType === 'zone') {
      const zoneLanding = session.allowedSections.includes('zone')
        ? 'zone'
        : session.allowedSections[0] || 'zone';
      setActiveSection(zoneLanding);
      return;
    }
    setActiveSection('overview');
  };

  if (!authToken || !authSession) {
    return (
      <>
        <LoginGate onAuthenticated={handleAuthenticated} />
        <OfflineIndicator />
      </>
    );
  }

  const openReportModal = (missionaryId?: string, quarter?: QuarterKey) => {
    setReportModalState({
      isOpen: true,
      missionaryId: missionaryId || scopedData.missionaries[0]?.id,
      quarter: quarter || 'Q1',
    });
  };

  const handleSelectProfile = (missionaryId: string) => {
    setFocusedMissionaryId(missionaryId);
    if (visibleNavItems.some((i) => i.id === 'missionaries')) {
      setActiveSection('missionaries');
    }
  };

  const handleOpenFellowship = (fellowshipId: string) => {
    setFocusedFellowshipId(fellowshipId);
    setActiveSection('fellowships');
  };

  const currentSection = visibleNavItems.some((i) => i.id === activeSection)
    ? activeSection
    : visibleNavItems[0]?.id || 'fellowships';

  const activeNavItem =
    navItems.find((n) => n.id === currentSection) || navItems[0];

  const mobilePrimaryTabs = visibleNavItems.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Institutional Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 bg-[#0f2922] text-slate-100 border-r border-emerald-950/40 z-30">
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <img
            src="/src/assets/images/mission_emblem_mark_1795334271807.jpg"
            alt={t(lang, 'የሚሽን ክፍል አርማ', 'Mission Department Emblem')}
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-bold text-white leading-snug">
              {t(lang, 'ደቡብ ምዕራብ ቀጠና ቃለ ሕይወት', 'Southwest Zone Kale Heywet')}
            </div>
            <div className="text-[11px] text-amber-300 font-medium mt-0.5 truncate">
              {t(lang, 'ሚሽን ክፍል · መጋቢ ደስታ ደኤ', "Mission Dept · Pastor Desta De'e")}
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label={t(lang, 'ዋና ሜኑ', 'Main Menu')}>
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const active = currentSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#0f2922] font-semibold shadow-xs'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src="/src/assets/images/coordinator_desta_avatar_1795334273378.jpg"
              alt={t(lang, 'መጋቢ ደስታ ደኤ', "Pastor Desta De'e")}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-white/20 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">
                {txData(authSession.label, lang)}
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                {authSession.portalType === 'fellowship' || authSession.fellowshipId
                  ? t(lang, 'መግቢያ፦ ሕብረቶች', 'Portal: Fellowships')
                  : authSession.portalType === 'zone'
                    ? t(lang, 'መግቢያ፦ ደቡብ ምዕራብ ቀጠና', 'Portal: Southwest Zone')
                    : t(lang, 'መግቢያ፦ የዋና አድሚን', 'Portal: Super Admin')}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-[11px] text-slate-300 font-medium">
              {t(lang, 'ቋንቋ', 'Language')}
            </span>
            <LanguageSwitcher dark />
          </div>

          <button
            type="button"
            onClick={() => exportFullMissionWorkbook(scopedData, selectedYear, lang)}
            className="w-full min-h-[40px] flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{t(lang, 'ወደ Excel አውርድ (.xlsx)', 'Download Excel (.xlsx)')}</span>
          </button>

          <button
            type="button"
            onClick={handleLockApp}
            className="w-full min-h-[38px] flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>{t(lang, 'ስርዓቱን ቆልፍ', 'Lock System')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-68 flex flex-col min-h-screen">
        {/* Compact Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 h-13 lg:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/src/assets/images/mission_emblem_mark_1795334271807.jpg"
              alt={t(lang, 'አርማ', 'Emblem')}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-cover lg:hidden shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm lg:text-base font-bold text-slate-900 truncate">
                {scopedFellowshipId && scopedData.fellowships[0]
                  ? txData(scopedData.fellowships[0].name, lang)
                  : activeNavItem.label}
              </div>
              <div className="hidden sm:block text-[11px] text-slate-500 truncate">
                {txData(data.departmentName, lang)} · {txData(selectedYear, lang)}{' '}
                {isSaving ? t(lang, '· በማስቀመጥ ላይ...', '· Saving...') : ''}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
              aria-label={t(lang, 'የሚሽን AI ረዳት ክፈት', 'Open Mission AI Assistant')}
            >
              <Bot className="w-4 h-4 text-emerald-800 shrink-0" />
              <span className="hidden sm:inline">{t(lang, 'AI ረዳት', 'AI Assistant')}</span>
              <span className="sm:hidden">AI</span>
            </button>
            <LanguageSwitcher compact />
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={handleLockApp}
              className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              aria-label={t(lang, 'ስርዓቱን ቆልፍ', 'Lock System')}
              title={t(lang, 'ስርዓቱን ቆልፍ', 'Lock System')}
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => exportFullMissionWorkbook(scopedData, selectedYear, lang)}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#0f2922] px-3 sm:px-4 py-2 text-xs font-semibold text-white hover:bg-[#163b31] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t(lang, 'ወደ Excel አውርድ', 'Export Excel')}</span>
              <span className="sm:hidden">Excel</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-4 sm:px-6 py-5 pb-24 lg:pb-8 max-w-7xl w-full mx-auto">
          {currentSection === 'overview' && (
            <OverviewDashboard
              data={scopedData}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              onNavigate={setActiveSection}
              onOpenReportModal={openReportModal}
              onExportExcel={() => exportFullMissionWorkbook(scopedData, selectedYear, lang)}
            />
          )}

          {currentSection === 'zone' && (
            <SouthwestZonePage
              data={scopedData}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              onOpenFellowship={handleOpenFellowship}
              onNavigate={setActiveSection}
              onExportExcel={() => exportFullMissionWorkbook(scopedData, selectedYear, lang)}
            />
          )}

          {currentSection === 'fellowships' && (
            <FellowshipsPage
              data={scopedData}
              scopedFellowshipId={scopedFellowshipId}
              focusedFellowshipId={scopedFellowshipId || focusedFellowshipId}
              onSelectFellowship={setFocusedFellowshipId}
              onAddFellowship={addFellowship}
              onUpdateFellowship={updateFellowship}
              onDeleteFellowship={deleteFellowship}
              onOpenMissionaryProfile={handleSelectProfile}
              onOpenReportModal={openReportModal}
            />
          )}

          {currentSection === 'gospel' && (
            <GospelMinistryPage
              data={scopedData}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              onAddYear={addYear}
              onAddFellowship={addFellowship}
              onUpdateFellowship={updateFellowship}
              onOpenReportModal={openReportModal}
              onSelectMissionaryProfile={handleSelectProfile}
            />
          )}

          {currentSection === 'spiritual' && (
            <SpiritualSectorPage
              data={scopedData}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              onAddYear={addYear}
              onOpenReportModal={openReportModal}
              onAddPlantingStation={addPlantingStation}
              onPromoteStationToChurch={promoteStationToChurch}
            />
          )}

          {currentSection === 'admin' && (
            <AdministrationPage
              data={scopedData}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
              onAddYear={addYear}
              onOpenReportModal={openReportModal}
              onUpdateMissionarySalary={(id, patch) => updateMissionary(id, patch)}
            />
          )}

          {currentSection === 'missionaries' && (
            <MissionaryProfilesPage
              data={scopedData}
              selectedYear={selectedYear}
              focusedMissionaryId={focusedMissionaryId}
              onSelectMissionary={setFocusedMissionaryId}
              onAddMissionary={addMissionary}
              onUpdateMissionary={updateMissionary}
              onOpenReportModal={openReportModal}
            />
          )}

          {currentSection === 'superadmin' && authSession.role === 'super_admin' && (
            <SuperAdminPage
              authToken={authToken}
              data={data}
              selectedYear={selectedYear}
              onExportExcel={() => exportFullMissionWorkbook(data, selectedYear, lang)}
              onResetDefaults={resetToDefaults}
              onLockApp={handleLockApp}
              onNavigate={setActiveSection}
              onUpdateFellowship={updateFellowship}
              onDeleteFellowship={deleteFellowship}
              onUpdateMissionary={updateMissionary}
              onDeleteMissionary={deleteMissionary}
              onOpenReportModal={openReportModal}
              onDeleteReport={deleteReport}
              onUpdatePlantingStation={updatePlantingStation}
              onDeletePlantingStation={deletePlantingStation}
            />
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label={t(lang, 'የሞባይል ዳሰሳ', 'Mobile Navigation')}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-15">
          {mobilePrimaryTabs.map((item) => {
            const Icon = item.icon;
            const active = currentSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active ? 'text-[#0f2922] font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-emerald-800' : ''}`} />
                <span className="text-[10px] leading-tight truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
              mobileMenuOpen ||
              !mobilePrimaryTabs.some((t) => t.id === currentSection)
                ? 'text-[#0f2922] font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] leading-tight truncate">
              {t(lang, 'ሁሉም ገጾች', 'All Pages')}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile All-Pages Bottom Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-xs">
          <div className="w-full rounded-t-3xl bg-white border-t border-slate-200 p-5 pb-8 space-y-4">
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" />
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-slate-900">
                {t(lang, 'ሁሉም የስርዓቱ ገጾች', 'All System Pages')}
              </div>
              <div className="flex items-center gap-2">
                <LanguageSwitcher compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={t(lang, 'ዝጋ', 'Close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const active = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-[48px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-left ${
                      active
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-emerald-800" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleLockApp();
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 text-xs font-bold text-amber-950"
            >
              <Lock className="w-4 h-4" />
              <span>{t(lang, 'ስርዓቱን ቆልፍ (ውጣ)', 'Lock System (Sign Out)')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Quarterly Report Entry Modal */}
      <ReportEntryModal
        isOpen={reportModalState.isOpen}
        onClose={() => setReportModalState({ isOpen: false })}
        missionaries={scopedData.missionaries}
        reports={scopedData.reports}
        availableYears={data.availableYears}
        initialMissionaryId={reportModalState.missionaryId}
        initialYear={selectedYear}
        initialQuarter={reportModalState.quarter}
        onSaveQuarter={upsertMissionaryQuarter}
      />

      {/* Context-Aware Gemini Multi-Turn Assistant */}
      <MissionGeminiChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        authToken={authToken}
        activeSection={currentSection}
        selectedYear={selectedYear}
        focusedFellowshipId={scopedFellowshipId || focusedFellowshipId}
        focusedFellowshipName={
          scopedData.fellowships.find(
            (f) => f.id === (scopedFellowshipId || focusedFellowshipId)
          )?.name ?? null
        }
        focusedMissionaryId={focusedMissionaryId}
        focusedMissionaryName={
          scopedData.missionaries.find((m) => m.id === focusedMissionaryId)?.fullName ?? null
        }
      />

      <OfflineIndicator />
    </div>
  );
}
