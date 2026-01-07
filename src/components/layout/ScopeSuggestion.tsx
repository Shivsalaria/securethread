import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { fetchScopeSuggestion } from '@/redux/asyncthunk/scopeSuggestion';
import { AppDispatch, RootState } from '@/redux/store/store';
import { frameworkData } from './Routes';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWandMagicSparkles, faCheckCircle, faXmark, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { ScopeSuggestionResponsePayload, SuggestedTechnique } from '@/redux/types/ScopeSuggestion';

interface ScopeSuggestionProps {
  profileName: string;
}

const ScopeSuggestion: React.FC<ScopeSuggestionProps> = ({ profileName }) => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const scopeSuggestionState = useSelector((state: RootState) => state.scopeSuggestion);
  // const profiles = useSelector((state: RootState) => state.profile.profiles);

  const [targetDescription, setTargetDescription] = useState('');
  const [targetType, setTargetType] = useState('api_service');
  const [engagementGoals, setEngagementGoals] = useState<string[]>(['']);
  const [constraints, setConstraints] = useState('');
  const [autoApply, setAutoApply] = useState(false);

  // Determine the active attack profile based on current route
  const getActiveAttackProfile = (): 'mitre-attack' | 'mitre-atlas' => {
    const currentRoot = location.pathname.split('/').filter(Boolean)[0];
    if (!currentRoot) return 'mitre-attack';

    // Check if path contains mitre-home or mitre-home
    if (location.pathname.includes('mitre-home') || location.pathname.includes('mitreHome')) {
      return 'mitre-attack';
    }

    // Find which main category this path belongs to
    const matchedCategory = frameworkData.find(cat =>
      cat.id === currentRoot ||
      cat.categories?.some(sub => sub.id === currentRoot)
    );

    // Return based on matched category, default to mitre-attack
    return matchedCategory?.id === 'mitreAtlas' ? 'mitre-atlas' : 'mitre-attack';
  };

  const handleGoalChange = (index: number, value: string) => {
    const newGoals = [...engagementGoals];
    newGoals[index] = value;
    setEngagementGoals(newGoals);
  };

  const addGoalField = () => {
    setEngagementGoals([...engagementGoals, '']);
  };

  const removeGoalField = (index: number) => {
    if (engagementGoals.length > 1) {
      const newGoals = engagementGoals.filter((_, i) => i !== index);
      setEngagementGoals(newGoals);
    }
  };

  const handleSubmit = () => {
    if (!profileName || !targetDescription.trim()) {
      return;
    }

    const attackProfile = getActiveAttackProfile();
    const filteredGoals = engagementGoals.filter(goal => goal.trim() !== '');

    const payload = {
      profile_name: profileName,
      attack_profile: attackProfile,
      target_description: targetDescription.trim(),
      target_type: targetType,
      engagement_goals: filteredGoals.length > 0 ? filteredGoals : [''],
      constraints: constraints.trim(),
      auto_apply: autoApply,
    };

    dispatch(fetchScopeSuggestion(payload));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-200 bg-red-950/40 border-red-400/40';
      case 'medium':
        return 'text-yellow-200 bg-yellow-950/40 border-yellow-400/40';
      case 'low':
        return 'text-blue-200 bg-blue-950/40 border-blue-400/40';
      default:
        return 'text-slate-200 bg-slate-900/60 border-slate-600/60';
    }
  };

  const renderTechniqueCard = (technique: SuggestedTechnique, index: number) => (
    <div
      key={`${technique.techniqueId}-${index}`}
      className="rounded-lg border border-white/10 bg-[#030a16]/90 p-4 shadow-xl shadow-black/60"
    >
      <div className="mb-3 flex items-start justify-between">
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-100">{technique.techniqueId}</span>
            <span className="text-sm font-medium text-slate-300">{technique.techniqueName}</span>
          </div>
          <div className="text-xs text-slate-400">{technique.tactic}</div>
        </div>
        <span
          className={`rounded-full border px-2 py-1 text-xs font-semibold ${getPriorityColor(technique.priority)}`}
        >
          {technique.priority.toUpperCase()}
        </span>
      </div>
      <p className="mb-3 text-sm text-slate-200">{technique.reasoning}</p>
      {technique.subTechniques && technique.subTechniques.length > 0 && (
        <div className="mt-3 border-t border-slate-800 pt-3">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-300">Sub-techniques</div>
          {technique.subTechniques.map((subTechnique, subIndex) => (
            <div
              key={`${subTechnique.subtechniqueId}-${subIndex}`}
              className="mb-2 rounded-md bg-slate-900/70 p-2 last:mb-0"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-100">{subTechnique.subtechniqueId}</span>
                <span className="text-xs font-medium text-slate-300">{subTechnique.subtechniqueName}</span>
                <span
                  className={`ml-auto rounded-full border px-1.5 py-0.5 text-xs font-semibold ${getPriorityColor(
                    subTechnique.priority
                  )}`}
                >
                  {subTechnique.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-300">{subTechnique.reasoning}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (scopeSuggestionState.data) {
    const data: ScopeSuggestionResponsePayload = scopeSuggestionState.data;
    return (
      <div className="flex h-full flex-col text-slate-100">
        <div className="mb-4 rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-[#05122d] via-[#030a18] to-[#010409] p-4 shadow-xl shadow-emerald-500/30">
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
              <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-300" />
            </div>
            <div>
              <div className="text-sm font-semibold text-emerald-50">{data.message}</div>
              <div className="mt-0.5 text-xs text-emerald-200">
                Profile: <span className="font-semibold">{data.profileName}</span> ·{' '}
                Attack Profile: <span className="font-semibold">{data.attackProfile}</span> ·{' '}
                Techniques: <span className="font-semibold">{data.suggestedTechniques.length}</span>
              </div>
            </div>
          </div>
        </div>

        {data.summary && (
          <div className="mb-4 rounded-md border border-blue-100 bg-blue-50/80 p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100">
                <FontAwesomeIcon icon={faInfoCircle} className="text-blue-700 text-xs" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">Executive Summary</p>
                <p className="text-xs text-blue-700">High‑level overview of suggested focus areas.</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-blue-900">{data.summary}</p>
          </div>
        )}

        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Suggested Techniques</h3>
            <p className="text-xs text-slate-500">
              Curated list of techniques based on your target description and goals.
            </p>
          </div>
        </div>

        <ScrollArea className="flex-1 rounded-sm border border-slate-100 bg-slate-50/40 p-3">
          <div className="space-y-3 pr-2">
            {data.suggestedTechniques.map((technique, index) => renderTechniqueCard(technique, index))}
          </div>
        </ScrollArea>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col text-slate-100">
      <div className="mb-4 rounded-md border border-white/10 bg-gradient-to-br from-[#05122d] via-[#030a18] to-[#010409] p-4 shadow-xl shadow-black/60">
        <div className="mb-1 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Scope Assistant
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-50">
              Generate a smart testing scope
            </h2>
          </div>
          <div className="hidden items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200 md:flex">
            <FontAwesomeIcon icon={faWandMagicSparkles} className="text-[11px]" />
            AI‑powered
          </div>
        </div>
        <p className="text-xs text-slate-300">
          Describe your target, what you want to achieve, and any constraints. We&apos;ll suggest a focused,
          prioritized set of techniques for your engagement.
        </p>
      </div>

      {scopeSuggestionState.error && (
        <div className="mb-3 rounded-md border border-red-400/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
          {scopeSuggestionState.error}
        </div>
      )}

      <ScrollArea className="flex-1 rounded-sm border border-white/10 bg-[#020617] p-4">
        <div className="space-y-6">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Target Description
            </label>
            <p className="mb-2 text-xs text-slate-400">
              Provide a concise description of the system, API, or service in scope. Include tech stack,
              critical flows, and environment details if relevant.
            </p>
            <Textarea
              className="min-h-[120px] w-full rounded-sm border border-white/10 bg-[#020c1c] p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:bg-[#030816] focus:ring-2 focus:ring-emerald-500/20"
              placeholder="Example: Public-facing REST API for our payments gateway, built with Node.js and Express..."
              value={targetDescription}
              onChange={(e) => setTargetDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Target Type
            </label>
            <p className="mb-2 text-xs text-slate-400">
              Helps us align tactics and techniques with the right threat model.
            </p>
            <Select value={targetType} onValueChange={setTargetType}>
              <SelectTrigger className="w-full rounded-sm border-white/10 bg-[#020c1c] text-sm text-slate-100 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20">
                <SelectValue placeholder="Select target type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="api_service">API Service</SelectItem>
                <SelectItem value="web_application">Web Application</SelectItem>
                <SelectItem value="mobile_app">Mobile Application</SelectItem>
                <SelectItem value="network_infrastructure">Network Infrastructure</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Engagement Goals
                </label>
                <p className="text-xs text-slate-400">
                  Capture the outcomes you care about most. We&apos;ll prioritize techniques accordingly.
                </p>
              </div>
              <span className="hidden rounded-sm bg-slate-900/60 px-2.5 py-1 text-[11px] font-medium text-center text-slate-200 md:inline">
                {engagementGoals.length} goal field{engagementGoals.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="space-y-2">
              {engagementGoals.map((goal, index) => (
                <div key={index} className="flex gap-2">
                  <Textarea
                    className="flex-1 rounded-sm border border-white/10 bg-[#020c1c] p-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:bg-[#030816] focus:ring-2 focus:ring-emerald-500/20"
                    placeholder={`Goal ${index + 1} (e.g. identify high-impact auth bypass paths, validate lateral movement paths...)`}
                    value={goal}
                    onChange={(e) => handleGoalChange(index, e.target.value)}
                  />
                  {engagementGoals.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeGoalField(index)}
                      className="mt-1 h-8 w-8 rounded-sm border border-transparent text-red-300 hover:border-red-400/40 hover:bg-red-950/40 hover:text-red-200"
                    >
                      <FontAwesomeIcon icon={faXmark} />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addGoalField}
                className="mt-1 w-full rounded-sm border-dashed border-slate-600/70 bg-slate-900/40 text-xs font-medium text-slate-200 hover:border-emerald-400/60 hover:bg-emerald-500/10"
              >
                + Add another goal
              </Button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Constraints (Optional)
            </label>
            <p className="mb-2 text-xs text-slate-400">
              Mention timelines, in‑scope / out‑of‑scope areas, tooling restrictions, or business sensitivities.
            </p>
            <Textarea
              className="min-h-[90px] w-full rounded-sm border border-white/10 bg-[#020c1c] p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:bg-[#030816] focus:ring-2 focus:ring-emerald-500/20"
              placeholder="Example: No production data exfiltration, avoid DoS-style techniques, read-only impact preferred..."
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Auto Apply
            </label>
            <div className="flex items-start gap-2 rounded-sm border border-white/10 bg-[#020617]/80 px-3 py-2.5">
              <Checkbox
                id="auto-apply"
                checked={autoApply}
                onCheckedChange={(checked) => setAutoApply(checked === true)}
              />
              <div className="space-y-0.5">
                <label
                  htmlFor="auto-apply"
                  className="cursor-pointer text-xs font-medium text-slate-100"
                >
                  Automatically apply suggested scope
                </label>
                <p className="text-[11px] text-slate-400">
                  When enabled, approved suggestions will be pushed directly into your active scope.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <Button
              onClick={handleSubmit}
              disabled={!profileName || !targetDescription.trim() || scopeSuggestionState.loading}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-[1.01] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FontAwesomeIcon icon={faWandMagicSparkles} className="text-xs" />
              {scopeSuggestionState.loading ? 'Generating Scope Suggestions...' : 'Generate Scope Suggestions'}
            </Button>

            {scopeSuggestionState.loading && (
              <div className="mt-3 rounded-2xl border border-emerald-400/40 bg-[#020617]/80 p-3 text-left shadow-lg shadow-emerald-500/30">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-200">
                  Working on your scope
                </div>
                <p className="mb-2 text-[11px] text-slate-300">
                  We&apos;re aligning your description and goals with the selected framework to surface the most relevant
                  techniques.
                </p>
                <div className="space-y-1.5">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-2 animate-pulse rounded-full bg-emerald-500/30"
                      style={{ width: `${70 + i * 8}%` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default ScopeSuggestion;

