import { MessageCircle, Phone, Info, Moon, Sun, Globe, Database, Shield, Users, Building2, Home } from 'lucide-react';
import { useI18n, LANGS, type Lang } from '@/context/I18nContext';
import { useTheme } from '@/context/ThemeContext';
import { useState, useRef, useEffect } from 'react';
import { BackupRestore } from '@/components/BackupRestore';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

const SUPPORT_PHONE = '966554363516';

export function SupportAbout({ onNavigateAdmin, onNavigateTeam }: { onNavigateAdmin?: () => void; onNavigateTeam?: () => void }) {
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { teamRole, profile, accounts, activeOwnerId, setActiveOwnerId } = useAuth();
  const [langOpen, setLangOpen] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const isPlatformAdmin = (profile?.role ?? userRole) === 'admin';
  const isAdmin = teamRole?.role === 'owner' && isPlatformAdmin;

  useEffect(() => {
    let cancelled = false;
    supabase.rpc('my_access_state').then(({ data }) => {
      if (!cancelled && data && typeof data === 'object' && 'role' in data) {
        setUserRole((data as { role: 'user' | 'admin' }).role);
      }
    });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="space-y-4">
      {/* My accounts — own account + accounts the user hosts for */}
      {accounts.length > 0 && (
        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
              <Building2 size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">حساباتي</p>
              <p className="text-xs text-slate-400">حسابك الأساسي والحسابات التي تعمل معها كمضيف</p>
            </div>
          </div>
          <div className="space-y-2">
            {accounts.map((a) => {
              const selected = activeOwnerId === a.owner_id;
              return (
                <button
                  key={a.owner_id}
                  onClick={() => setActiveOwnerId(selected ? null : a.owner_id)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-start transition-colors ${
                    selected
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 ring-1 ring-emerald-300 dark:ring-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white ${
                      a.is_self ? 'bg-slate-600' : 'bg-emerald-600'
                    }`}>
                      {a.is_self ? <Home size={13} /> : <Building2 size={13} />}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                          {a.is_self ? 'حسابي الأساسي' : (a.owner_name?.trim() || 'حساب مالك')}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                          a.is_self
                            ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                            : 'bg-sky-100 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400'
                        }`}>
                          {a.is_self ? 'مالك' : 'مضيف'}
                        </span>
                      </span>
                      <span className="block text-[10px] text-slate-400 truncate mt-0.5" dir="ltr">{a.owner_email}</span>
                    </span>
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full shrink-0 ${
                    selected ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                  }`}>
                    {selected ? 'مُحدد' : 'عرض'}
                  </span>
                </button>
              );
            })}
            <p className="text-[10px] text-slate-400 leading-relaxed">
              عند عدم تحديد حساب معيّن تظهر شقق جميع الحسابات معاً في كل الصفحات. يمكنك التبديل بسرعة من الشريط العلوي.
            </p>
          </div>
        </div>
      )}

      {/* Team — owner only */}
      {onNavigateTeam && (
        <button
          onClick={onNavigateTeam}
          className="card p-4 w-full flex items-center justify-between text-start transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-violet-50 dark:bg-violet-950/30">
              <Users size={20} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('team_title')}</p>
              <p className="text-xs text-slate-400">{t('team_manage_desc')}</p>
            </div>
          </div>
          <span className="text-slate-300 dark:text-slate-600 text-lg">›</span>
        </button>
      )}

      {/* Admin Panel — admin only */}
      {isAdmin && onNavigateAdmin && (
        <button
          onClick={onNavigateAdmin}
          className="card p-4 w-full flex items-center justify-between text-start transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/30">
              <Shield size={20} className="text-sky-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('admin')}</p>
              <p className="text-xs text-slate-400">{t('admin_title')}</p>
            </div>
          </div>
          <span className="text-slate-300 dark:text-slate-600 text-lg">›</span>
        </button>
      )}

      {/* Dark/Light Mode Toggle */}
      <div className="card p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
            {theme === 'light' ? <Moon size={20} className="text-slate-600" /> : <Sun size={20} className="text-amber-400" />}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('dark_mode')}</p>
            <p className="text-xs text-slate-400">{theme === 'dark' ? t('dark_mode') : t('light_mode')}</p>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          role="switch"
          aria-checked={theme === 'dark'}
          className={`relative w-12 h-7 rounded-full transition-colors ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'}`}
        >
          <span
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${theme === 'dark' ? 'left-1' : 'left-6'}`}
          />
        </button>
      </div>

      {/* Language Switcher */}
      <div className="card p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
            <Globe size={20} className="text-slate-600 dark:text-slate-300" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">اللغة</p>
            <p className="text-xs text-slate-400">{LANGS.find((l) => l.code === lang)?.label}</p>
          </div>
        </div>
        <div ref={langRef} className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {LANGS.find((l) => l.code === lang)?.label}
            <Globe size={16} className="text-slate-400" />
          </button>
          {langOpen && (
            <div className="absolute top-full mt-1 inset-x-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-10 animate-slide-down">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code as Lang); setLangOpen(false); }}
                  className={`w-full text-start px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                    lang === l.code ? 'font-bold text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Backup */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Database size={20} className="text-slate-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{t('backup_section_title')}</h3>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {t('backup_section_desc')}
        </p>
        <BackupRestore />
      </div>

      {/* Support & About */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Info size={20} className="text-slate-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{t('support_about')}</h3>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {t('about_description')}
        </p>

        <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-800">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{t('app_version')}</span>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">v1.0</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`https://wa.me/${SUPPORT_PHONE}?text=${encodeURIComponent('مرحباً، أحتاج للمساعدة في تطبيق الشبح')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-success flex-1"
          >
            <MessageCircle size={18} />
            {t('whatsapp_support')}
          </a>
          <a
            href={`tel:+${SUPPORT_PHONE}`}
            className="btn-primary flex-1"
          >
            <Phone size={18} />
            {t('call_support')}
          </a>
        </div>
      </div>
    </div>
  );
}
