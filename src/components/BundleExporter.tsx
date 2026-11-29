import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { BUNDLE_FILES, BundleTargetFile, getAllBundleZipEntries } from '../bundle/bundleTemplates';
import { StrataButton, StrataMenuList, StrataPanel, StrataTabs } from '../kit/StrataPrimitives';
import { strataAudio } from '../kit/strataAudio';
import { triggerZipDownload } from '../utils/zipBuilder';

const TARGET_TABS = [
  { id: 'css', label: 'CSS & JSON Tokens' },
  { id: 'react', label: 'Web / React' },
  { id: 'qt', label: 'Linux Qt6 / PySide6' },
  { id: 'gtk4', label: 'Linux GTK4' },
  { id: 'godot', label: 'Godot 4' },
  { id: 'imgui', label: 'C++ Dear ImGui' },
];

export function BundleExporter() {
  const [activeTarget, setActiveTarget] = useState<BundleTargetFile['target']>('qt');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const matchingFiles = BUNDLE_FILES.filter((f) => f.target === activeTarget);
  const [selectedFileId, setSelectedFileId] = useState<string>(matchingFiles[0]?.id ?? BUNDLE_FILES[0].id);

  const activeFile =
    matchingFiles.find((f) => f.id === selectedFileId) ?? matchingFiles[0] ?? BUNDLE_FILES[0];

  const handleTargetChange = (nextTarget: string) => {
    const t = nextTarget as BundleTargetFile['target'];
    setActiveTarget(t);
    const first = BUNDLE_FILES.find((f) => f.target === t);
    if (first) setSelectedFileId(first.id);
  };

  const handleCopyFile = () => {
    navigator.clipboard.writeText(activeFile.content).catch(() => {});
    strataAudio.playSelect();
    setCopiedId(activeFile.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleDownloadSingle = () => {
    strataAudio.playSelect();
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadZip = () => {
    strataAudio.playSelect();
    triggerZipDownload('strata-ui-bundle.zip', getAllBundleZipEntries());
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <StrataTabs tabs={TARGET_TABS} activeTab={activeTarget} onChange={handleTargetChange} />
        <StrataButton variant="primary" onClick={handleDownloadZip}>
          <Download className="w-4 h-4" />
          <span>Download Complete Bundle (.zip)</span>
        </StrataButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <StrataPanel title="Package Files" subtitle={`${matchingFiles.length} included`} surface="elevated" className="flex-1">
            <div className="flex flex-col gap-4">
              <StrataMenuList
                items={matchingFiles.map((f) => ({
                  id: f.id,
                  label: f.filename,
                  meta: f.language.toUpperCase(),
                }))}
                activeId={activeFile.id}
                onSelect={setSelectedFileId}
                ariaLabel="Bundle Files"
              />
              <div className="pt-3 border-t border-[var(--strata-border)] flex flex-col gap-2">
                <div className="text-xs font-semibold text-[var(--strata-ink)]">Integration Notes</div>
                <p className="text-xs leading-relaxed text-[var(--strata-ink-muted)]">
                  {activeFile.summary}
                </p>
                <div className="font-mono text-[11px] text-[var(--strata-ink-muted)] pt-1">
                  Archive path: {activeFile.zipPath}
                </div>
              </div>
            </div>
          </StrataPanel>
        </div>

        <div className="lg:col-span-8 flex flex-col">
          <StrataPanel
            title={activeFile.filename}
            subtitle={activeFile.zipPath}
            rightSlot={
              <div className="flex items-center gap-2">
                <StrataButton size="sm" onClick={handleCopyFile}>
                  {copiedId === activeFile.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === activeFile.id ? 'Copied' : 'Copy Code'}</span>
                </StrataButton>
                <StrataButton size="sm" onClick={handleDownloadSingle}>
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Save File</span>
                </StrataButton>
              </div>
            }
            surface="panel"
            className="flex-1 flex flex-col"
          >
            <pre className="w-full max-h-[440px] overflow-auto p-4 border border-[var(--strata-border)] bg-[var(--strata-bg)] text-xs leading-relaxed font-mono text-[var(--strata-ink)] tabular-nums">
              <code>{activeFile.content}</code>
            </pre>
          </StrataPanel>
        </div>
      </div>
    </div>
  );
}
