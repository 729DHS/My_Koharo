import { friendsSelf } from '@constants/friends-config';
import { useTranslation } from '@hooks/useTranslation';
import { useClipboard } from 'foxact/use-clipboard';
import { useCallback, useState } from 'react';
import { selfFriendLinkToYaml, toFireflyEntry } from '@/lib/friends';

interface FriendSelfInfoProps {
  /** Page locale, passed explicitly so SSR renders the right language. */
  locale?: string;
}

/** A single copyable field row. */
function CopyRow({
  label,
  value,
  copyLabel,
  copiedLabel,
}: {
  label: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const { copied, copy } = useClipboard({ timeout: 2000 });

  return (
    <div className="flex flex-col gap-1 border-gray-100 border-b py-3 last:border-b-0 dark:border-gray-800">
      <div className="flex items-center justify-between gap-3">
        <span className="font-bold text-gray-400 text-xs uppercase tracking-wide">{label}</span>
        <button
          type="button"
          onClick={() => copy(value)}
          className="shrink-0 rounded-lg border border-gray-200 px-2.5 py-1 font-bold text-gray-500 text-xs transition-colors hover:border-pink-300 hover:text-pink-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-pink-700 dark:hover:text-pink-300"
        >
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <code className="break-all text-gray-700 text-sm dark:text-gray-300">{value}</code>
    </div>
  );
}

export default function FriendSelfInfo({ locale: localeOverride }: FriendSelfInfoProps = {}) {
  const { t } = useTranslation(localeOverride);
  const { copied: yamlCopied, copy: copyYaml } = useClipboard({ timeout: 2000 });
  const { copied: jsonCopied, copy: copyJson } = useClipboard({ timeout: 2000 });
  const [showYaml, setShowYaml] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const yaml = selfFriendLinkToYaml(friendsSelf);
  const json = JSON.stringify([toFireflyEntry(friendsSelf)], null, 2);

  const handleCopyYaml = useCallback(() => {
    copyYaml(yaml);
  }, [copyYaml, yaml]);

  const handleCopyJson = useCallback(() => {
    copyJson(json);
  }, [copyJson, json]);

  return (
    <div className="mb-4 w-full">
      <div className="overflow-hidden rounded-3xl border-2 border-gray-100 bg-white p-6 shadow-sm md:p-3 dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-gray-100 dark:border-gray-700">
            <img src={friendsSelf.image} alt={friendsSelf.owner} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-black text-gray-800 text-xl dark:text-white">{friendsSelf.site}</h2>
            <p className="truncate font-medium text-gray-500 text-sm dark:text-gray-400">{friendsSelf.desc}</p>
          </div>
        </div>

        <p className="mb-2 font-medium text-gray-500 text-sm dark:text-gray-400">{t('friends.selfHint')}</p>

        <div className="rounded-xl bg-gray-50 px-4 dark:bg-gray-800/50">
          <CopyRow
            label={t('friends.siteName')}
            value={friendsSelf.site}
            copyLabel={t('friends.copy')}
            copiedLabel={t('friends.copied')}
          />
          <CopyRow
            label={t('friends.siteUrl')}
            value={friendsSelf.url}
            copyLabel={t('friends.copy')}
            copiedLabel={t('friends.copied')}
          />
          <CopyRow
            label={t('friends.siteDesc')}
            value={friendsSelf.desc}
            copyLabel={t('friends.copy')}
            copiedLabel={t('friends.copied')}
          />
          <CopyRow
            label={t('friends.avatarUrl')}
            value={friendsSelf.image}
            copyLabel={t('friends.copy')}
            copiedLabel={t('friends.copied')}
          />
          {friendsSelf.icon && (
            <CopyRow
              label={t('friends.iconUrl')}
              value={friendsSelf.icon}
              copyLabel={t('friends.copy')}
              copiedLabel={t('friends.copied')}
            />
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowYaml((v) => !v)}
            className="rounded-xl border-2 border-gray-200 border-dashed px-3 py-2 font-bold text-gray-600 text-sm transition-colors hover:border-pink-300 hover:text-pink-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-pink-700 dark:hover:text-pink-300"
          >
            {t('friends.selfYamlToggle')}
          </button>
          <button
            type="button"
            onClick={handleCopyYaml}
            className="rounded-xl bg-pink-100 px-3 py-2 font-bold text-pink-600 text-sm transition-colors hover:bg-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:hover:bg-pink-900/50"
          >
            {yamlCopied ? t('friends.copiedConfig') : t('friends.copyConfig')}
          </button>
          <button
            type="button"
            onClick={() => setShowJson((v) => !v)}
            className="rounded-xl border-2 border-gray-200 border-dashed px-3 py-2 font-bold text-gray-600 text-sm transition-colors hover:border-pink-300 hover:text-pink-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-pink-700 dark:hover:text-pink-300"
          >
            {t('friends.selfJsonToggle')}
          </button>
          <button
            type="button"
            onClick={handleCopyJson}
            className="rounded-xl bg-pink-100 px-3 py-2 font-bold text-pink-600 text-sm transition-colors hover:bg-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:hover:bg-pink-900/50"
          >
            {jsonCopied ? t('friends.copiedConfig') : t('friends.copyJsonConfig')}
          </button>
        </div>

        {showYaml && (
          <pre className="mt-3 overflow-x-auto rounded-xl border-2 border-gray-100 bg-gray-50 p-4 font-mono text-gray-600 text-xs leading-relaxed dark:border-gray-700 dark:bg-gray-950/50 dark:text-gray-300">
            {yaml}
          </pre>
        )}

        {showJson && (
          <pre className="mt-3 overflow-x-auto rounded-xl border-2 border-gray-100 bg-gray-50 p-4 font-mono text-gray-600 text-xs leading-relaxed dark:border-gray-700 dark:bg-gray-950/50 dark:text-gray-300">
            {json}
          </pre>
        )}
      </div>
    </div>
  );
}
