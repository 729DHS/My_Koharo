import { bgmConfig } from '@constants/site-config';
import { useTranslation } from '@hooks/useTranslation';
import { useStore } from '@nanostores/react';
import { $bgmActiveTab, $bgmPanelOpen, openBgmPanel, setBgmActiveTab } from '@store/bgm';

export default function BgmPlaylistConsole() {
  const { t } = useTranslation();
  const activeTab = useStore($bgmActiveTab);
  const panelOpen = useStore($bgmPanelOpen);

  if (!bgmConfig.enabled || bgmConfig.audio.length === 0) {
    return <div className="rounded-2xl border border-border/60 bg-card p-5 text-muted-foreground">{t('bgm.empty')}</div>;
  }

  return (
    <section className="space-y-4">
      <p className="text-muted-foreground text-sm">{t('bgm.intro')}</p>

      <div className="grid gap-3">
        {bgmConfig.audio.map((group, index) => {
          const isActive = activeTab === index;
          return (
            <button
              type="button"
              key={`${group.title || 'playlist'}-${index}`}
              onClick={() => {
                setBgmActiveTab(index);
                openBgmPanel();
              }}
              className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                isActive
                  ? 'border-primary/70 bg-primary/10 text-foreground'
                  : 'border-border/60 bg-card hover:border-primary/40 hover:bg-accent/40'
              }`}
            >
              <div className="font-semibold">{group.title || t('bgm.playlistFallback', { index: index + 1 })}</div>
              <div className="mt-1 text-muted-foreground text-xs">{t('bgm.sourceCount', { count: group.list.length })}</div>
            </button>
          );
        })}
      </div>

      <p className="text-muted-foreground text-xs">{panelOpen ? t('bgm.panelOpen') : t('bgm.panelHint')}</p>
    </section>
  );
}
