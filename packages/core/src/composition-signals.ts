import type { CompositionSignal } from '@tasteforge/knowledge/compositions';

// Keep phrases anchored to a task or supplied material. A brand adjective alone
// is weak evidence for a decision about information layout.
const phrases: Record<CompositionSignal, string[]> = {
  'visual-browse': [
    'by photo',
    'by photos',
    'browse photos',
    'photo search',
    'photos of',
    'by image',
    'by images',
    'by photograph',
    'photographs',
    'photo gallery',
    'image grid',
    'visual browsing',
    'by appearance',
    'by color',
    'by colour',
    'thumbnails',
    'qua ảnh',
    'xem ảnh',
    'duyệt ảnh',
    'theo ảnh',
    'bằng hình ảnh',
    'thư viện ảnh',
    'lưới ảnh',
    'theo màu sắc',
  ],
  'missing-images': [
    'no image',
    'no images',
    'no photo',
    'no photos',
    'no photograph',
    'no photographs',
    'without a photo',
    'without a photograph',
    'without photographs',
    'without photo',
    'without image',
    'photos unavailable',
    'photographs unavailable',
    'images unavailable',
    'images are unavailable',
    'photos are unavailable',
    'photographs are unavailable',
    'photos are missing',
    'images are missing',
    'photographs are missing',
    'no thumbnails',
    'no photography',
    'without photos',
    'without images',
    'without an image',
    'missing images',
    'missing photos',
    'no cover images',
    'text only',
    'imageless',
    'thiếu ảnh',
    'không có ảnh',
    'không có hình ảnh',
    'không có hình',
    'không cần ảnh',
    'không có ảnh bìa',
    'chỉ có văn bản',
  ],
  'compare-records': ['compare', 'side by side', 'compare attributes', 'so sánh', 'đối chiếu'],
  'aligned-rows': [
    'in rows',
    'across rows',
    'row by row',
    'theo hàng',
    'giữa các hàng',
    'từng dòng',
  ],
  'lookup-id': [
    'inventory id',
    'accession number',
    'by id',
    'by identifier',
    'by code',
    'record number',
    'mã hiện vật',
    'theo mã',
    'số đăng ký',
    'mã hồ sơ',
  ],
  'urgent-work': [
    'urgent',
    'triage',
    'overdue',
    'deadlines',
    'deadline',
    'khẩn cấp',
    'quá hạn',
    'hạn chót',
    'ưu tiên xử lý',
  ],
  trend: [
    'trend',
    'trends',
    'over time',
    'drill down',
    'time series',
    'xu hướng',
    'theo thời gian',
    'chuỗi thời gian',
  ],
  specifications: [
    'dimensions',
    'measurements',
    'specifications',
    'size chart',
    'kích thước',
    'số đo',
    'thông số',
  ],
  'dependent-options': [
    'dependent options',
    'configure',
    'configuration',
    'select options',
    'customize',
    'tùy chọn phụ thuộc',
    'cấu hình',
    'chọn phiên bản',
    'tùy chỉnh',
  ],
  'curated-selection': [
    'curated',
    'featured collection',
    'featured products',
    'tuyển chọn',
    'bộ sưu tập nổi bật',
    'sản phẩm nổi bật',
  ],
  'sequential-steps': [
    'step by step',
    'steps in order',
    'setup steps',
    'procedure',
    'walkthrough',
    'từng bước',
    'theo thứ tự',
    'quy trình',
  ],
  hierarchy: [
    'category tree',
    'parent to child',
    'subcategories',
    'nested categories',
    'cây danh mục',
    'mục con',
    'phân cấp',
  ],
  'peer-routes': [
    'choose a department',
    'choose a path',
    'choose a learning path',
    'by audience',
    'service directory',
    'chọn phòng ban',
    'chọn lộ trình',
    'theo đối tượng',
    'danh bạ dịch vụ',
  ],
  'annotated-evidence': [
    'annotated',
    'citations',
    'supporting evidence',
    'figure captions',
    'annotations',
    'chú thích',
    'trích dẫn',
    'bằng chứng',
  ],
};

const negated = /(?:^| )(?:not|never|avoid|without|no|không|tránh|đừng)(?: \S+){0,2} $/u;

export function compositionSignals(inputs: string[]): CompositionSignal[] {
  const clauses = inputs.flatMap((input) =>
    input
      .normalize('NFC')
      .toLowerCase()
      .replace(/n['’]t\b/gu, ' not')
      .split(/[.,;!?\n]|\s+(?:but|however|nhưng|tuy nhiên)\s+/u)
      .map((part) => ' ' + part.replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' '),
  );
  return (Object.keys(phrases) as CompositionSignal[]).filter((signal) =>
    phrases[signal].some((phrase) =>
      clauses.some((clause) => {
        const pattern = ' ' + phrase + ' ';
        let start = clause.indexOf(pattern);
        while (start >= 0) {
          if (!negated.test(clause.slice(0, start + 1))) return true;
          start = clause.indexOf(pattern, start + 1);
        }
        return false;
      }),
    ),
  );
}
