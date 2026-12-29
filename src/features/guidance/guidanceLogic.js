import { findDocumentChecklistMatch } from './documentChecklistLogic.js';

export const GUIDANCE_TABS = ['guide', 'prep', 'steps', 'wizard'];
export const DEFAULT_GUIDANCE_TAB = 'guide';

export function resolveGuidanceTab(tab) {
  return GUIDANCE_TABS.includes(tab) ? tab : DEFAULT_GUIDANCE_TAB;
}

function findIn(list, id) {
  if (!Array.isArray(list) || !id) return null;
  return list.find((item) => item && item.id === id) || null;
}

export function findGuideWalkthroughStep(walkthrough, id) {
  return findIn(walkthrough, id);
}

export function findComplaintRoute(routes, id) {
  return findIn(routes, id);
}

export function resolveGuidanceTarget(
  target,
  {
    steps = [],
    requiredInfo = [],
    walkthrough = [],
    routes = [],
    documentChecklist = [],
  } = {}
) {
  if (typeof target !== 'string' || !target.trim()) return null;
  const key = target.trim();

  if (GUIDANCE_TABS.includes(key)) {
    return { tab: key, focusId: null };
  }

  const step = findIn(steps, key);
  if (step) return { tab: 'steps', focusId: step.id };

  const required = findIn(requiredInfo, key);
  if (required) return { tab: 'prep', focusId: required.id };

  const guideStep = findIn(walkthrough, key);
  if (guideStep) return { tab: 'guide', focusId: guideStep.id };

  const route = findIn(routes, key);
  if (route) return { tab: 'guide', focusId: route.id };

  const docMatch = findDocumentChecklistMatch(documentChecklist, key);
  if (docMatch) {
    return {
      tab: 'prep',
      focusId: docMatch.item ? docMatch.item.id : docMatch.group.id,
    };
  }

  return null;
}

export function getGuidePreparationProgress(walkthrough, reviewedIds) {
  const list = Array.isArray(walkthrough)
    ? walkthrough.filter((item) => item && item.id)
    : [];
  const validIds = new Set(list.map((item) => item.id));
  const reviewedSet = new Set(
    (Array.isArray(reviewedIds) ? reviewedIds : []).filter((id) =>
      validIds.has(id)
    )
  );
  const total = list.length;
  const completed = reviewedSet.size;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}

export function getGuidanceItemHistoryInfo(
  id,
  {
    steps = [],
    requiredInfo = [],
    walkthrough = [],
    routes = [],
    documentChecklist = [],
  } = {}
) {
  const guideStep = findIn(walkthrough, id);
  if (guideStep) {
    return {
      title: `Guide Step ${guideStep.number}: ${guideStep.title}`,
      type: 'Complaint Step',
    };
  }
  const step = findIn(steps, id);
  if (step) {
    return {
      title: `Step ${step.number}: ${step.title}`,
      type: 'Complaint Step',
    };
  }
  const route = findIn(routes, id);
  if (route) {
    return {
      title: `Complaint Route: ${route.title}`,
      type: 'Complaint Step',
    };
  }
  const required = findIn(requiredInfo, id);
  if (required) {
    return {
      title: required.category,
      type: 'Required Document',
    };
  }
  const docMatch = findDocumentChecklistMatch(documentChecklist, id);
  if (docMatch) {
    return {
      title: docMatch.item ? docMatch.item.title : docMatch.group.category,
      type: 'Required Document',
    };
  }
  return null;
}
