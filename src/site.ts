export const SITE = {
  name: 'طريقي',
  description: 'الوظيفة العمومية، الدعم النفسي، وأسئلة الواقع المغربي في مكان واحد.',
};
export const CATEGORIES = {
  jobs: { label: 'وظائف', color: '#1d5a96' },
  mind: { label: 'نفسية', color: '#0b6e69' },
  society: { label: 'مجتمع', color: '#9a4d12' },
} as const;

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('ar-MA', { dateStyle: 'long', numberingSystem: 'latn' }).format(d);

export const readingTime = (text = '') => {
  const n = Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 180));
  return n === 1 ? 'دقيقة قراءة' : n === 2 ? 'دقيقتان للقراءة' : n <= 10 ? `${n} دقائق للقراءة` : `${n} دقيقة للقراءة`;
};
