import React, { useState } from 'react';
import { SmartPushSchedule, QueuedPushNotification } from '../../types';
import { smartPushService } from '../../services/smartPushService';
import {
  X,
  Bell,
  Sparkles,
  Clock,
  TrendingUp,
  Zap,
  CheckCircle2,
  Calendar,
  Send,
  Sliders,
  ShieldCheck,
} from 'lucide-react';

interface SmartPushSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmartPushSchedulerModal: React.FC<SmartPushSchedulerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [schedule, setSchedule] = useState<SmartPushSchedule>(() =>
    smartPushService.calculateSmartSchedule()
  );
  const [deliveryMode, setDeliveryMode] = useState<'smart_ai' | 'immediate'>(
    schedule.deliveryMode
  );
  const [testNotificationSent, setTestNotificationSent] = useState(false);

  if (!isOpen) return null;

  const handleQueueTestAlert = () => {
    const alert = smartPushService.queueSmartNotification(
      '🚀 Siber Turnuva Bildirimi',
      'Yapay zeka analizine göre şu an bildirim açma olasılığın en yüksek seviyede!',
      'event_drop'
    );
    setSchedule((prev) => ({
      ...prev,
      queuedNotifications: [alert, ...prev.queuedNotifications],
    }));
    setTestNotificationSent(true);
    setTimeout(() => setTestNotificationSent(false), 3500);
  };

  const maxFreq = Math.max(...schedule.activeHoursDistribution, 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-xl bg-[#131314] border border-[#00f0ff]/40 rounded-3xl p-6 shadow-[0_0_60px_rgba(0,240,255,0.2)] flex flex-col gap-5 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00f0ff]/20 border border-[#00f0ff]/50 flex items-center justify-center text-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.3)]">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] font-bold uppercase tracking-wider">
                  FCM & CLOUD FUNCTIONS AI MODÜLÜ
                </span>
                <span className="text-[9px] bg-[#caff33]/20 text-[#caff33] px-1.5 py-0.2 rounded font-bold">
                  GOLDEN HOUR
                </span>
              </div>
              <h2 className="text-base font-bold text-white font-['Montserrat']">
                Akıllı Bildirim Zamanlaması (Smart Delivery)
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Golden Hour Big Stat Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#00f0ff]/20 via-[#571bc1]/20 to-[#caff33]/15 border border-[#00f0ff]/40 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#00f0ff] font-bold block">
              HESAPLANAN EN AKTİF SAAT ARALIĞI
            </span>
            <h3 className="text-2xl font-black font-['Montserrat'] text-white flex items-center gap-2 mt-0.5">
              {schedule.calculatedGoldenHour.toString().padStart(2, '0')}:00 -{' '}
              {((schedule.calculatedGoldenHour + 1) % 24).toString().padStart(2, '0')}:00
            </h3>
            <p className="text-[11px] text-[#c6c6cc] mt-1 font-['Inter']">
              Uygulamayı açma ve yanıtlama olasılığın bu aralıkta{' '}
              <strong className="text-[#caff33]">%{schedule.confidenceScore}</strong> seviyesinde.
            </p>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#00f0ff] to-[#caff33] text-black flex flex-col items-center justify-center shadow-[0_0_20px_#00f0ff]">
            <Clock className="w-6 h-6 stroke-[2.5]" />
            <span className="text-[9px] font-bold font-['JetBrains_Mono']">
              {schedule.calculatedGoldenHour}:00
            </span>
          </div>
        </div>

        {/* 24-Hour Activity Histogram */}
        <div className="space-y-2 p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white font-['Montserrat'] flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#00f0ff]" />
              24 Saatlik Kullanıcı Aktivite Dağılımı & Tahmin Eğrisi
            </span>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33]">
              Tepe Noktası: {schedule.calculatedGoldenHour}:00
            </span>
          </div>

          {/* Bar chart */}
          <div className="flex items-end gap-1 h-24 pt-4 px-1">
            {schedule.activeHoursDistribution.map((freq, hour) => {
              const isPeak = hour === schedule.calculatedGoldenHour;
              const heightPercent = Math.max(12, Math.round((freq / maxFreq) * 100));
              return (
                <div
                  key={hour}
                  className="flex-1 flex flex-col items-center gap-1 group relative"
                >
                  <div
                    className="w-full rounded-t-md transition-all duration-300"
                    style={{
                      height: `${heightPercent}%`,
                      backgroundColor: isPeak
                        ? '#caff33'
                        : hour >= 19 && hour <= 23
                        ? '#00f0ff'
                        : 'rgba(255,255,255,0.15)',
                      boxShadow: isPeak ? '0 0 10px #caff33' : 'none',
                    }}
                  />
                  {hour % 4 === 0 && (
                    <span className="text-[8px] font-['JetBrains_Mono'] text-[#c6c6cc]">
                      {hour}
                    </span>
                  )}

                  {/* Tooltip on hover */}
                  <div className="absolute -top-7 hidden group-hover:flex px-1.5 py-0.5 rounded bg-black/90 border border-white/20 text-[9px] text-white font-mono z-20 whitespace-nowrap">
                    {hour}:00 ({freq} puan)
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Queued Notifications Task Queue */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white font-['Montserrat'] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#00f0ff]" />
              Altın Saate Göre Zamanlanmış Bildirim Kuyruğu (Task Queue)
            </h4>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              {schedule.queuedNotifications.length} Bildirim Beklemede
            </span>
          </div>

          <div className="space-y-2">
            {schedule.queuedNotifications.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 flex items-center justify-center text-[#00f0ff] flex-shrink-0 mt-0.5">
                    <Bell className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white font-['Montserrat']">
                      {item.title}
                    </h5>
                    <p className="text-[11px] text-[#c6c6cc] mt-0.5 leading-snug">
                      {item.body}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-[10px] font-['JetBrains_Mono'] font-bold text-[#caff33] bg-[#caff33]/15 px-2 py-0.5 rounded border border-[#caff33]/30">
                    🕒 {item.scheduledTimeFormatted}
                  </span>
                  <span className="text-[9px] text-[#00f0ff] font-['JetBrains_Mono']">
                    %{item.predictedOpenProbability} Açılma Oranı
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Controls & Simulation */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="text-[11px] text-[#c6c6cc]">
            {testNotificationSent ? (
              <span className="text-[#caff33] font-['JetBrains_Mono'] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Test bildirimi altın saate kuyruklandı!
              </span>
            ) : (
              <span>Yapay zeka teslimat motoru aktif</span>
            )}
          </div>

          <button
            onClick={handleQueueTestAlert}
            className="px-4 py-2 rounded-xl bg-[#00f0ff] hover:bg-[#33f3ff] text-black text-xs font-bold font-['Montserrat'] shadow-[0_0_15px_rgba(0,240,255,0.4)] transition flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            Örnek Bildirim Kuyrukla
          </button>
        </div>
      </div>
    </div>
  );
};
