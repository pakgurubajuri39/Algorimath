import React from 'react';
import { KUMON_LEVELS, GRADE_GROUP_MAP, LEVEL_TIER_CONFIGS } from '../data/kumonCurriculum';
import { GradeGroup } from '../types';
import { Layers, Award, FileText, ListOrdered } from 'lucide-react';

interface LevelSelectorProps {
  selectedLevelId: string;
  onSelectLevel: (levelId: string) => void;
  selectedTopicId?: string;
  onSelectTopic?: (topicId: string) => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  selectedLevelId,
  onSelectLevel,
  selectedTopicId,
  onSelectTopic,
}) => {
  const currentLevel = KUMON_LEVELS.find((l) => l.id === selectedLevelId) || KUMON_LEVELS[0];
  const tierConfig = LEVEL_TIER_CONFIGS[currentLevel.tierId];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-xs space-y-3.5">
      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#0056B3]" />
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
            Hierarki Kumon (6A s.d. O &amp; X)
          </h3>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200">
          Level: <strong className="text-[#0056B3]">{selectedLevelId}</strong>
        </span>
      </div>

      {/* Grade Groups Row */}
      <div className="space-y-2.5">
        {(Object.keys(GRADE_GROUP_MAP) as GradeGroup[]).map((groupKey) => {
          const group = GRADE_GROUP_MAP[groupKey];
          return (
            <div key={groupKey} className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                <span>{group.label}</span>
                <span className="text-[9px] lowercase text-gray-400 font-normal">{group.desc}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {group.levels.map((lvlId) => {
                  const isSelected = lvlId === selectedLevelId;
                  const lvlData = KUMON_LEVELS.find((l) => l.id === lvlId);
                  return (
                    <button
                      key={lvlId}
                      type="button"
                      id={`btn-select-level-${lvlId}`}
                      onClick={() => onSelectLevel(lvlId)}
                      title={lvlData?.name || `Level ${lvlId}`}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition border ${
                        isSelected
                          ? 'bg-[#0056B3] text-white border-[#004494] shadow-xs'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                      }`}
                    >
                      {lvlId}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Level Details & Subtopics */}
      <div className="bg-gray-50 border border-gray-200 rounded p-3 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#0056B3]" />
              {currentLevel.name}
            </div>
            <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
              {currentLevel.description}
            </p>
          </div>
          <span className="px-1.5 py-0.5 bg-blue-100 text-[#0056B3] rounded text-[10px] font-semibold shrink-0">
            {currentLevel.gradeLabel}
          </span>
        </div>

        {/* Tier Specification Badge */}
        {tierConfig && (
          <div className="bg-white border border-blue-200/80 rounded p-2.5 space-y-1.5 shadow-2xs">
            <div className="text-[10px] font-bold text-[#0056B3] uppercase tracking-wider flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {tierConfig.name}
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-700">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-gray-900">Lembar:</span> {tierConfig.sheetTarget}
              </div>
              <div className="flex items-center gap-1">
                <ListOrdered className="w-3 h-3 text-gray-400" />
                <span className="font-semibold text-gray-900">Target:</span> {tierConfig.questionTarget}
              </div>
            </div>
            <div className="text-[10px] text-gray-500 italic">
              {tierConfig.characteristics}
            </div>
          </div>
        )}

        <div className="border-t border-gray-200 pt-2">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
            Pilihan Fokus Materi / Subtopik:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {currentLevel.defaultTopics.map((top) => {
              const isTopSelected =
                selectedTopicId === top.id || (!selectedTopicId && top === currentLevel.defaultTopics[0]);
              return (
                <button
                  key={top.id}
                  type="button"
                  id={`btn-select-topic-${top.id}`}
                  onClick={() => onSelectTopic && onSelectTopic(top.id)}
                  className={`text-left p-2 rounded border text-xs transition ${
                    isTopSelected
                      ? 'bg-blue-50 border-[#0056B3] text-[#0056B3] font-medium shadow-2xs'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-[11px] text-gray-900">{top.name}</div>
                  <div className="text-[10px] text-gray-500 line-clamp-1">{top.description}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
