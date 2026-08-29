import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../services/i18n';
import { UserProfile, ReportRecord } from '../../types';
import { firestoreService, FIRESTORE_COMPOSITE_INDEX_EXPLANATION } from '../../services/firestoreService';
import { firebaseAuth } from '../../services/firebase';
import {
  Shield,
  Users,
  Activity,
  Crown,
  DollarSign,
  AlertTriangle,
  Ban,
  Search,
  CheckCircle,
  Eye,
  MessageSquare,
  Sparkles,
  Database,
  Lock,
  Unlock,
  Filter,
  RefreshCw,
  X,
  FileCode,
  Check,
  ChevronRight,
} from 'lucide-react';

interface AdminDashboardViewProps {
  user: UserProfile;
  onNavigateBack: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  user,
  onNavigateBack,
}) => {
  const { t } = useTranslation();
  const [currentUser, setCurrentUser] = useState<UserProfile>(user);
  const [activeTab, setActiveTab] = useState<'overview' | 'moderation' | 'indexes'>('overview');
  const [reports, setReports] = useState<ReportRecord[]>(firestoreService.getAdminReports());
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals inside Admin Desk
  const [inspectingReport, setInspectingReport] = useState<ReportRecord | null>(null);
  const [warningModalReport, setWarningModalReport] = useState<ReportRecord | null>(null);
  const [customWarningReason, setCustomWarningReason] = useState<string>('Topluluk ve Saygı Kuralları İhlali (1. İhtar)');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<boolean>(false);

  // Time range for charts
  const [chartRange, setChartRange] = useState<'7d' | '30d'>('7d');

  useEffect(() => {
    const unsub = firebaseAuth.subscribe((u) => {
      if (u) setCurrentUser(u);
    });
    return unsub;
  }, []);

  const refreshReports = () => {
    setReports([...firestoreService.getAdminReports()]);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Admin Actions
  const handleSendWarning = () => {
    if (!warningModalReport) return;
    const res = firestoreService.adminWarnUser(warningModalReport.id, customWarningReason);
    setWarningModalReport(null);
    refreshReports();
    showToast(`⚠️ @${res.updatedReport.reported_name || 'Kullanıcı'} uyarısı gönderildi ve siciline işlendi.`);
  };

  const handlePermanentBan = (report: ReportRecord) => {
    if (window.confirm(`@${report.reported_name || report.reported_uid} hesabını ve cihaz kimliğini (Device UUID) kalıcı olarak yasaklamak istediğinizden emin misiniz?`)) {
      const res = firestoreService.adminBanUser(report.id, `Yönetici Moderasyon Kararı (Şikayet ID: ${report.id})`);
      refreshReports();
      showToast(`🚫 @${res.updatedReport.reported_name || 'Kullanıcı'} kalıcı olarak banlandı ve cihazı kara listeye alındı.`);
    }
  };

  const handleDismissReport = (reportId: string) => {
    firestoreService.adminDismissReport(reportId);
    refreshReports();
    showToast('🛡️ Şikayet incelendi olarak arşivlendi.');
  };

  const handleToggleAdminRole = () => {
    const updated = firebaseAuth.toggleAdminRole();
    if (updated) {
      setCurrentUser(updated);
      showToast(updated.role === 'admin' ? '🛡️ Yönetici (Admin) Yetkisi Tanımlandı!' : '👤 Standart Kullanıcı Rolüne Geçildi.');
    }
  };

  // Filtered reports
  const filteredReports = reports.filter((r) => {
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchQuery =
      !q ||
      (r.reported_name && r.reported_name.toLowerCase().includes(q)) ||
      (r.reporter_name && r.reporter_name.toLowerCase().includes(q)) ||
      (r.reason && r.reason.toLowerCase().includes(q)) ||
      r.reported_uid.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const pendingCount = reports.filter((r) => r.status === 'pending').length;

  // Chart data simulation
  const dauData = [18200, 19450, 21300, 22100, 23800, 24650, 24930];
  const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const maxDau = 26000;

  const revenueData = [11200, 12800, 13400, 12900, 14200, 15100, 14650];
  const maxRev = 16000;

  // Role Gate
  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 pb-28 flex flex-col gap-6 font-['Inter'] animate-in fade-in duration-300">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1b1b1c]/95 border border-[#d0bcff] px-5 py-2.5 rounded-full text-xs text-white shadow-[0_0_30px_rgba(87,27,193,0.5)] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#caff33]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#18181b] via-[#211b2e] to-[#18181b] border border-[#d0bcff]/30 shadow-[0_0_40px_rgba(87,27,193,0.25)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#571bc1] to-[#00f0ff] flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,240,255,0.4)]">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-white font-['Montserrat']">
                {t('admin.title')}
              </h1>
              <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/40 text-[#d0bcff] font-bold">
                ROOT v3.2
              </span>
            </div>
            <p className="text-xs text-[#c6c6cc]">
              {t('admin.subtitle')}
            </p>
          </div>
        </div>

        {/* Developer Admin Toggle Switch */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleAdminRole}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-['JetBrains_Mono'] font-semibold transition-all ${
              isAdmin
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-amber-500/20 border-amber-500/50 text-amber-300'
            }`}
          >
            {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{isAdmin ? 'Admin Modu: AKTİF' : 'Admin Modunu Aç (Demo)'}</span>
          </button>
        </div>
      </div>

      {!isAdmin ? (
        /* Access Denied Warning */
        <div className="p-8 rounded-3xl bg-[#1b1b1c] border border-red-500/40 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-['Montserrat']">
              {t('admin.accessDenied')}
            </h2>
            <p className="text-xs text-[#c6c6cc] max-w-md mx-auto mt-1">
              Bu ekran Firestore <code className="text-[#00f0ff] font-['JetBrains_Mono']">role: 'admin'</code> kuralı ile korunmaktadır. Test ve inceleme amacıyla yukarıdaki "Admin Modunu Aç (Demo)" butonuna tıklayabilirsiniz.
            </p>
          </div>
          <button
            onClick={handleToggleAdminRole}
            className="px-6 py-2.5 rounded-xl bg-[#571bc1] hover:bg-[#571bc1]/80 text-white font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(87,27,193,0.4)] transition"
          >
            Geliştirici Admin Yetkisini Etkinleştir
          </button>
        </div>
      ) : (
        <>
          {/* Top Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-['Montserrat'] transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#571bc1] text-white shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-[#c6c6cc]'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>{t('admin.overview')}</span>
            </button>

            <button
              onClick={() => setActiveTab('moderation')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-['Montserrat'] transition-all relative ${
                activeTab === 'moderation'
                  ? 'bg-[#571bc1] text-white shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-[#c6c6cc]'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>{t('admin.moderation')}</span>
              {pendingCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('indexes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-['Montserrat'] transition-all ${
                activeTab === 'indexes'
                  ? 'bg-[#571bc1] text-white shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-[#c6c6cc]'
              }`}
            >
              <Database className="w-4 h-4 text-[#00f0ff]" />
              <span>{t('admin.indexes')}</span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW & REAL-TIME STATS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {/* Total Users */}
                <div className="bg-[#18181b] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#c6c6cc] mb-2">
                    <span className="text-xs font-medium">{t('admin.totalUsers')}</span>
                    <Users className="w-4 h-4 text-[#00f0ff]" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-['JetBrains_Mono'] text-white">
                      142,850
                    </h3>
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                      ↑ +14.2% bu hafta
                    </span>
                  </div>
                </div>

                {/* DAU */}
                <div className="bg-[#18181b] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#c6c6cc] mb-2">
                    <span className="text-xs font-medium">{t('admin.dau')}</span>
                    <Activity className="w-4 h-4 text-[#caff33]" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-['JetBrains_Mono'] text-white">
                      24,930
                    </h3>
                    <span className="text-[11px] text-[#c6c6cc] block mt-1">
                      %88 Mobil / %12 Web
                    </span>
                  </div>
                </div>

                {/* VIP Subscribers */}
                <div className="bg-[#18181b] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#c6c6cc] mb-2">
                    <span className="text-xs font-medium">{t('admin.vipUsers')}</span>
                    <Crown className="w-4 h-4 text-[#ffd700]" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-['JetBrains_Mono'] text-[#ffd700]">
                      4,810
                    </h3>
                    <span className="text-[11px] text-[#ffd700]/80 block mt-1">
                      Aylık $48.1K MRR
                    </span>
                  </div>
                </div>

                {/* Daily Revenue */}
                <div className="bg-[#18181b] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#c6c6cc] mb-2">
                    <span className="text-xs font-medium">{t('admin.dailyRevenue')}</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-['JetBrains_Mono'] text-emerald-300">
                      $14,650
                    </h3>
                    <span className="text-[11px] text-[#c6c6cc] block mt-1">
                      985,000 NC Dolaşımda
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Performance Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* 7-Day DAU Chart */}
                <div className="bg-[#18181b] border border-white/10 rounded-3xl p-5 shadow-md flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-white font-['Montserrat']">
                        {t('admin.dauTrend')}
                      </h4>
                      <span className="text-[11px] text-[#c6c6cc]">Günlük Aktif Kullanıcı İvmesi</span>
                    </div>
                    <span className="text-xs font-['JetBrains_Mono'] text-[#caff33] font-bold">
                      Zirve: 24.9K
                    </span>
                  </div>

                  {/* SVG Chart */}
                  <div className="h-44 w-full flex items-end justify-between gap-2 pt-6 px-2">
                    {dauData.map((val, idx) => {
                      const heightPercent = (val / maxDau) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                          <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc] opacity-0 group-hover:opacity-100 transition">
                            {(val / 1000).toFixed(1)}k
                          </span>
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className="w-full bg-gradient-to-t from-[#571bc1] to-[#00f0ff] rounded-t-lg transition-all group-hover:brightness-125 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                          />
                          <span className="text-[10px] text-[#c6c6cc] font-['JetBrains_Mono']">
                            {days[idx]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 7-Day Revenue Chart */}
                <div className="bg-[#18181b] border border-white/10 rounded-3xl p-5 shadow-md flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-white font-['Montserrat']">
                        {t('admin.revenueTrend')}
                      </h4>
                      <span className="text-[11px] text-[#c6c6cc]">IAP Jeton + RevenueCat VIP Gelirleri</span>
                    </div>
                    <span className="text-xs font-['JetBrains_Mono'] text-emerald-400 font-bold">
                      Ort: $13.7K/Gün
                    </span>
                  </div>

                  {/* SVG Chart */}
                  <div className="h-44 w-full flex items-end justify-between gap-2 pt-6 px-2">
                    {revenueData.map((val, idx) => {
                      const heightPercent = (val / maxRev) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                          <span className="text-[10px] font-['JetBrains_Mono'] text-emerald-300 opacity-0 group-hover:opacity-100 transition">
                            ${(val / 1000).toFixed(1)}k
                          </span>
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className="w-full bg-gradient-to-t from-emerald-600 to-[#caff33] rounded-t-lg transition-all group-hover:brightness-125 group-hover:shadow-[0_0_15px_rgba(202,255,51,0.5)]"
                          />
                          <span className="text-[10px] text-[#c6c6cc] font-['JetBrains_Mono']">
                            {days[idx]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MODERATION DESK (ŞİKAYET MASASI) */}
          {activeTab === 'moderation' && (
            <div className="space-y-4">
              {/* Controls bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#18181b] p-4 rounded-2xl border border-white/10">
                {/* Search */}
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#c6c6cc] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Kullanıcı veya sebep ara..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#d0bcff]"
                  />
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                  {['all', 'pending', 'reviewed', 'actioned'].map((statusKey) => (
                    <button
                      key={statusKey}
                      onClick={() => setFilterStatus(statusKey)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                        filterStatus === statusKey
                          ? 'bg-[#571bc1] text-white'
                          : 'bg-white/5 hover:bg-white/10 text-[#c6c6cc]'
                      }`}
                    >
                      {statusKey === 'all'
                        ? 'Tümü'
                        : statusKey === 'pending'
                        ? 'Bekleyen'
                        : statusKey === 'reviewed'
                        ? 'İncelenen'
                        : 'Aksiyon Alınan'}
                    </button>
                  ))}

                  <button
                    onClick={refreshReports}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white transition"
                    title="Yenile"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Reports Table */}
              <div className="bg-[#18181b] border border-white/10 rounded-3xl overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/5 border-b border-white/10 text-[#c6c6cc] uppercase text-[10px] font-['JetBrains_Mono']">
                      <tr>
                        <th className="py-3.5 px-4">Şikayet Edilen</th>
                        <th className="py-3.5 px-4">Şikayet Eden</th>
                        <th className="py-3.5 px-4">Kategori & Sebep</th>
                        <th className="py-3.5 px-4">Ciddiyet</th>
                        <th className="py-3.5 px-4">Tarih</th>
                        <th className="py-3.5 px-4">Durum</th>
                        <th className="py-3.5 px-4 text-right">Moderasyon Aksiyonu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredReports.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-10 text-center text-[#c6c6cc]">
                            Eşleşen şikayet kaydı bulunamadı.
                          </td>
                        </tr>
                      ) : (
                        filteredReports.map((r) => {
                          const isCritical = r.severity === 'critical' || r.severity === 'high';
                          return (
                            <tr key={r.id} className="hover:bg-white/[0.02] transition">
                              {/* Reported user */}
                              <td className="py-3 px-4 font-semibold text-white">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-[11px]">
                                    {(r.reported_name || r.reported_uid).substring(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <span>@{r.reported_name || r.reported_uid}</span>
                                    <span className="block text-[10px] text-[#c6c6cc] font-['JetBrains_Mono']">
                                      Hedef: {r.target_type || 'chat'}
                                    </span>
                                  </div>
                                </div>
                              </td>

                              {/* Reporter */}
                              <td className="py-3 px-4 text-[#c6c6cc]">
                                @{r.reporter_name || r.reporter_uid}
                              </td>

                              {/* Reason */}
                              <td className="py-3 px-4 max-w-xs">
                                <span className="font-semibold text-white block truncate">
                                  {r.reason}
                                </span>
                                {r.chat_snippet && (
                                  <span className="text-[10px] text-[#c6c6cc] truncate block italic">
                                    "{r.chat_snippet}"
                                  </span>
                                )}
                              </td>

                              {/* Severity */}
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-['JetBrains_Mono'] font-bold uppercase ${
                                    isCritical
                                      ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                  }`}
                                >
                                  {r.severity || 'normal'}
                                </span>
                              </td>

                              {/* Date */}
                              <td className="py-3 px-4 text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
                                {new Date(r.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </td>

                              {/* Status */}
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-['JetBrains_Mono'] font-bold uppercase ${
                                    r.status === 'pending'
                                      ? 'bg-amber-500/20 text-amber-300'
                                      : r.status === 'actioned'
                                      ? 'bg-red-500/20 text-red-300'
                                      : 'bg-emerald-500/20 text-emerald-300'
                                  }`}
                                >
                                  {r.status}
                                </span>
                              </td>

                              {/* Action buttons */}
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {/* 1. Inspect Chat Logs */}
                                  <button
                                    onClick={() => setInspectingReport(r)}
                                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#00f0ff] border border-white/5"
                                    title="Mesaj Geçmişini İncele"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>

                                  {/* 2. Send Warning */}
                                  <button
                                    onClick={() => setWarningModalReport(r)}
                                    className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-[11px] font-semibold flex items-center gap-1"
                                    title="Uyarı Gönder"
                                  >
                                    <AlertTriangle className="w-3 h-3" />
                                    <span>Uyarı</span>
                                  </button>

                                  {/* 3. Permanent 1-Click Ban */}
                                  <button
                                    onClick={() => handlePermanentBan(r)}
                                    className="px-2 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm"
                                    title="Tek Tıkla Kalıcı Olarak Banla"
                                  >
                                    <Ban className="w-3 h-3" />
                                    <span>Banla</span>
                                  </button>

                                  {/* 4. Dismiss */}
                                  {r.status === 'pending' && (
                                    <button
                                      onClick={() => handleDismissReport(r.id)}
                                      className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-[#c6c6cc] hover:text-emerald-300 border border-white/5"
                                      title="Şikayeti Kapat / Onayla"
                                    >
                                      <CheckCircle className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FIRESTORE COMPOSITE INDEXES & ARCHITECTURE */}
          {activeTab === 'indexes' && (
            <div className="space-y-4 font-['Inter']">
              <div className="bg-[#18181b] border border-white/10 rounded-3xl p-6 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#00f0ff]/20 border border-[#00f0ff]/30 flex items-center justify-center text-[#00f0ff]">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-['Montserrat']">
                        Firestore Birleşik İndeks (Composite Index) Stratejisi
                      </h3>
                      <span className="text-[11px] text-[#c6c6cc]">
                        Milyonlarca kullanıcı için .limit() & .startAfter() ile yüksek performans
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(FIRESTORE_COMPOSITE_INDEX_EXPLANATION);
                      setCopiedIndex(true);
                      setTimeout(() => setCopiedIndex(false), 2000);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#00f0ff] font-['JetBrains_Mono'] transition"
                  >
                    {copiedIndex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <FileCode className="w-3.5 h-3.5" />}
                    <span>{copiedIndex ? 'Kopyalandı!' : 'Kuralları Kopyala'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Swipes index */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5 font-['Montserrat']">
                      <span className="w-2 h-2 rounded-full bg-[#00f0ff]"></span>
                      1. Swipes & Eşleşme Koleksiyonu
                    </h4>
                    <p className="text-[11px] text-[#c6c6cc] leading-relaxed">
                      Zaten sağa/sola kaydırılan kullanıcıların tekrar Keşfet ekranında çekilmesini engeller.
                    </p>
                    <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[10px] font-['JetBrains_Mono'] text-[#d0bcff]">
                      Collection: <strong>swipes</strong> (swiper_uid: ASC, timestamp: DESC)
                    </div>
                  </div>

                  {/* Feed index */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5 font-['Montserrat']">
                      <span className="w-2 h-2 rounded-full bg-[#caff33]"></span>
                      2. Feed Posts Cursor Pagination
                    </h4>
                    <p className="text-[11px] text-[#c6c6cc] leading-relaxed">
                      Sonsuz kaydırma (Infinite Scroll) sırasında 10'arlı paketler halinde sıfır bellek tüketimi sağlar.
                    </p>
                    <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[10px] font-['JetBrains_Mono'] text-[#caff33]">
                      Collection: <strong>posts</strong> (authorUid: ASC, timestamp: DESC)
                    </div>
                  </div>

                  {/* Moderation index */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5 font-['Montserrat']">
                      <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      3. UGC Şikayet Masası İndeksi
                    </h4>
                    <p className="text-[11px] text-[#c6c6cc] leading-relaxed">
                      Yöneticilerin bekleyen şikayetleri anlık sıralaması ve filtrelemesi için optimize edilmiştir.
                    </p>
                    <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[10px] font-['JetBrains_Mono'] text-red-300">
                      Collection: <strong>reports</strong> (status: ASC, severity: DESC, timestamp: DESC)
                    </div>
                  </div>

                  {/* Blocks index */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5 font-['Montserrat']">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      4. Blocks & UGC Engelleme
                    </h4>
                    <p className="text-[11px] text-[#c6c6cc] leading-relaxed">
                      Engellenen kullanıcıların akış ve keşfet sorgularından otomatik olarak dışlanması.
                    </p>
                    <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[10px] font-['JetBrains_Mono'] text-amber-300">
                      Collection: <strong>blocks</strong> (blocker_uid: ASC, blocked_uid: ASC)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* INSPECT CHAT LOGS MODAL */}
      {inspectingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn font-['Inter']">
          <div className="relative w-full max-w-lg bg-[#18181b] border border-white/20 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#00f0ff]" />
                <h3 className="text-sm font-bold text-white font-['Montserrat']">
                  {t('admin.chatLogsTitle')}
                </h3>
              </div>
              <button
                onClick={() => setInspectingReport(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-xs space-y-1 text-[#c6c6cc]">
              <div>Şikayet Edilen: <strong className="text-white">@{inspectingReport.reported_name || inspectingReport.reported_uid}</strong></div>
              <div>Şikayet Eden: <strong className="text-white">@{inspectingReport.reporter_name || inspectingReport.reporter_uid}</strong></div>
              <div>Kategori: <strong className="text-red-400 font-['JetBrains_Mono'] uppercase">{inspectingReport.category || 'Belirtilmedi'}</strong></div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#c6c6cc]">Olay Anı Mesaj / İçerik Günlüğü:</span>
              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-['JetBrains_Mono'] text-xs text-white/90 leading-relaxed max-h-48 overflow-y-auto">
                {inspectingReport.chat_snippet || 'Özel bir mesaj kesiti bulunmamaktadır. Şikayet gerekçesi: ' + inspectingReport.reason}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setInspectingReport(null)}
                className="px-4 py-2 rounded-xl bg-white/10 text-xs font-semibold text-white"
              >
                {t('common.close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEND WARNING MODAL */}
      {warningModalReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn font-['Inter']">
          <div className="relative w-full max-w-md bg-[#18181b] border border-amber-500/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.3)] flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold text-white font-['Montserrat']">
                  Resmi Uyarı İlet (Warning 1/2)
                </h3>
              </div>
              <button
                onClick={() => setWarningModalReport(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-[#c6c6cc]">
              Hedef Kullanıcı: <strong className="text-white">@{warningModalReport.reported_name || warningModalReport.reported_uid}</strong>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#c6c6cc]">{t('admin.warningReason')}</label>
              <textarea
                value={customWarningReason}
                onChange={(e) => setCustomWarningReason(e.target.value)}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500/50 resize-none font-['Inter']"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setWarningModalReport(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#c6c6cc]"
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={handleSendWarning}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-['Montserrat'] font-bold text-xs shadow-md transition"
              >
                Uyarıyı Gönder & Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
