export const FAQ_TOPIC_ORDER = Object.freeze([
  'All',
  'Legal Basics',
  'Consumer Rights',
  'Complaint Process',
  'Using Claimora',
]);

export function buildFaqSearchText(faq) {
  return [faq?.topic, faq?.question, faq?.answer]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function getFaqTopics(items) {
  const list = Array.isArray(items) ? items : [];
  const present = new Set(
    list.map((f) => f?.topic).filter((t) => typeof t === 'string' && t.trim())
  );
  const ordered = FAQ_TOPIC_ORDER.filter((t) => t === 'All' || present.has(t));
  for (const topic of present) {
    if (!ordered.includes(topic)) ordered.push(topic);
  }
  return ordered;
}

export function getFaqTopicCounts(items) {
  const list = Array.isArray(items) ? items : [];
  const counts = { All: list.length };
  for (const faq of list) {
    const topic = faq?.topic;
    if (typeof topic === 'string' && topic.trim()) {
      counts[topic] = (counts[topic] || 0) + 1;
    }
  }
  return counts;
}

export function filterFaqs(items, { topic = 'All', query = '' } = {}) {
  const list = Array.isArray(items) ? items : [];
  const selected = typeof topic === 'string' ? topic : 'All';
  const q = String(query || '').trim().toLowerCase();
  return list.filter((faq) => {
    if (selected !== 'All' && faq?.topic !== selected) return false;
    if (!q) return true;
    return buildFaqSearchText(faq).includes(q);
  });
}
