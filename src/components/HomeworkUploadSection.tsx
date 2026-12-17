import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { HomeworkSubject, HomeworkSubmission } from '../types';

interface HomeworkUploadSectionProps {
  submissions: HomeworkSubmission[];
  onAddSubmission: (
    submission: Omit<HomeworkSubmission, 'id' | 'submittedAt' | 'parentChecked'>,
    alsoCompleteTodo: boolean
  ) => void;
  onToggleParentCheck: (id: string) => void;
  onDeleteSubmission: (id: string) => void;
}

const SUBJECTS: { id: HomeworkSubject; label: string; color: string }[] = [
  { id: 'korean', label: '국어', color: '#B84770' },
  { id: 'math', label: '수학', color: '#5647A8' },
  { id: 'english', label: '영어', color: '#2B7A57' },
  { id: 'science', label: '과학', color: '#B55D21' },
  { id: 'social', label: '사회', color: '#3E6E9E' },
  { id: 'etc', label: '기타·일기', color: '#6D5F70' },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('이미지 읽기에 실패했어요.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('파일을 열 수 없어요.'));
    reader.readAsDataURL(file);
  });
}

export function HomeworkUploadSection({
  submissions,
  onAddSubmission,
  onToggleParentCheck,
  onDeleteSubmission,
}: HomeworkUploadSectionProps) {
  const [subject, setSubject] = useState<HomeworkSubject>('math');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [fileSizeLabel, setFileSizeLabel] = useState<string | undefined>(undefined);
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [alsoCompleteTodo, setAlsoCompleteTodo] = useState(true);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('10MB 이하의 사진이나 숙제 파일을 올려 주세요.');
      return;
    }

    setFileName(file.name);
    setFileSizeLabel(formatBytes(file.size));

    if (file.type.startsWith('image/')) {
      try {
        const compressed = await compressImageToDataUrl(file);
        setImageDataUrl(compressed);
      } catch {
        setUploadError('사진을 불러오지 못했어요. 다른 사진으로 시도해 주세요.');
        setImageDataUrl(undefined);
      }
    } else {
      setImageDataUrl(undefined);
    }
  };

  const clearAttachment = () => {
    setFileName(undefined);
    setFileSizeLabel(undefined);
    setImageDataUrl(undefined);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAddSubmission(
      {
        subject,
        title: trimmedTitle,
        note: note.trim(),
        fileName,
        fileSizeLabel,
        imageDataUrl,
      },
      alsoCompleteTodo
    );

    setTitle('');
    setNote('');
    clearAttachment();
  };

  const checkedCount = submissions.filter((s) => s.parentChecked).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Homework Upload Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white border border-[#EFE3EA] rounded-3xl p-6 space-y-5"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#6F63B8]">
            숙제 사진·파일 제출함
          </p>
          <h2 className="font-display text-2xl text-[#382D3B]">
            오늘 끝낸 숙제 올리기
          </h2>
          <p className="text-xs text-[#6D5F70] leading-relaxed">
            공책·문제집 사진이나 숙제 파일을 올려 기록해 두면 부모님이나 선생님이 확인 도장을 찍어 줄 수 있어요.
          </p>
        </div>

        {/* Subject Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#5A4B5E]">
            과목 선택
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="숙제 과목 선택">
            {SUBJECTS.map((item) => {
              const active = subject === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubject(item.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#382D3B] text-white border-[#382D3B]'
                      : 'bg-[#FAF6F8] text-[#625467] border-[#EFE3EA] hover:bg-[#F2E8EE]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Homework Title */}
        <div className="space-y-1.5">
          <label
            htmlFor="hw-title"
            className="block text-xs font-semibold text-[#5A4B5E]"
          >
            숙제 제목
          </label>
          <input
            id="hw-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 수학 익힘책 24~25쪽 풀기"
            maxLength={80}
            required
            className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E7D8E2] text-sm text-[#382D3B] placeholder:text-[#A494A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F63B8]"
          />
        </div>

        {/* File / Photo Attachment */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#5A4B5E]">
            숙제 사진 또는 파일 첨부 (선택)
          </span>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf,.doc,.docx,.hwp,.txt"
            onChange={handleFileChange}
            className="sr-only"
            id="hw-file-input"
          />

          {!fileName ? (
            <label
              htmlFor="hw-file-input"
              className="flex flex-col items-center justify-center gap-2 min-h-[112px] px-4 py-5 rounded-2xl border-2 border-dashed border-[#DFD2E8] bg-[#FCF9FF] hover:bg-[#F6F0FF] cursor-pointer transition-colors text-center"
            >
              <Upload className="w-5 h-5 text-[#6F63B8]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#4B3F5E]">
                사진 찍기 또는 숙제 파일 고르기
              </span>
              <span className="text-xs text-[#7E718F]">
                JPG, PNG, PDF, 문서 파일 (최대 10MB)
              </span>
            </label>
          ) : (
            <div className="rounded-2xl border border-[#E6DCF3] bg-[#FAF7FF] p-3.5 space-y-3">
              {imageDataUrl && (
                <img
                  src={imageDataUrl}
                  alt="첨부한 숙제 미리보기"
                  className="w-full max-h-48 object-cover rounded-xl border border-[#EAE1F5]"
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {imageDataUrl ? (
                    <ImageIcon className="w-4 h-4 text-[#6F63B8] shrink-0" aria-hidden="true" />
                  ) : (
                    <FileText className="w-4 h-4 text-[#6F63B8] shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-xs font-medium text-[#382D3B] truncate">
                    {fileName}
                  </span>
                  {fileSizeLabel && (
                    <span className="text-[11px] text-[#7D6C80] shrink-0 tabular-nums">
                      ({fileSizeLabel})
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={clearAttachment}
                  aria-label="첨부 파일 지우기"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#7D6C80] hover:text-[#C84B6E] hover:bg-white"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {uploadError && (
            <p className="text-xs text-[#B83B5E] font-medium">{uploadError}</p>
          )}
        </div>

        {/* Short Memo */}
        <div className="space-y-1.5">
          <label
            htmlFor="hw-note"
            className="block text-xs font-semibold text-[#5A4B5E]"
          >
            한 줄 소감 또는 질문 (선택)
          </label>
          <textarea
            id="hw-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="예: 4번 문제가 조금 헷갈렸는데 끝까지 풀어 봤어요!"
            maxLength={160}
            className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E7D8E2] text-sm text-[#382D3B] placeholder:text-[#A494A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F63B8] resize-none"
          />
        </div>

        {/* Sync to Today's To-Do option */}
        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#5A4B5E]">
          <input
            type="checkbox"
            checked={alsoCompleteTodo}
            onChange={(e) => setAlsoCompleteTodo(e.target.checked)}
            className="w-4 h-4 rounded accent-[#3D9970]"
          />
          <span>오늘의 할 일 목록에도 완료 항목으로 함께 기록하기</span>
        </label>

        <button
          type="submit"
          disabled={!title.trim()}
          className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#6F63B8] hover:bg-[#5B4FA4] disabled:bg-[#DFD9F0] disabled:text-[#8E85A8] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Upload className="w-4 h-4" aria-hidden="true" />
          숙제 올리기 완료
        </button>
      </form>

      {/* Right: Submitted Homework List */}
      <section className="lg:col-span-7 bg-white border border-[#EFE3EA] rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F3EAF0] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl text-[#382D3B]">
            올린 숙제 목록
          </h2>
          <p className="text-xs text-[#7D6C80] tabular-nums">
            제출 {submissions.length}건
            <span className="mx-1.5 text-[#D8C4D2]" aria-hidden="true">
              ·
            </span>
            확인 도장 {checkedCount}건
          </p>
        </div>

        {submissions.length === 0 ? (
          <div className="px-6 py-14 text-center space-y-2">
            <p className="font-display text-lg text-[#5A4B5E]">
              아직 올린 숙제가 없어요
            </p>
            <p className="text-sm text-[#8B7B8F]">
              왼쪽에서 숙제 제목을 적고 사진이나 파일을 올려 첫 숙제를 기록해 보세요!
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#F5ECF2]">
            {submissions.map((item) => {
              const subjMeta =
                SUBJECTS.find((s) => s.id === item.subject) ?? SUBJECTS[5];
              const dateText = new Intl.DateTimeFormat('ko-KR', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }).format(new Date(item.submittedAt));

              return (
                <li
                  key={item.id}
                  className={`p-5 sm:p-6 space-y-3 transition-colors ${
                    item.parentChecked ? 'bg-[#F8FDFB]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs text-[#7D6C80]">
                        <span
                          className="font-semibold"
                          style={{ color: subjMeta.color }}
                        >
                          {subjMeta.label}
                        </span>
                        <span className="mx-1.5 text-[#D8C4D2]" aria-hidden="true">
                          ·
                        </span>
                        <span className="tabular-nums">{dateText}</span>
                        {item.parentChecked && (
                          <>
                            <span
                              className="mx-1.5 text-[#D8C4D2]"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span className="font-semibold text-[#246B4C]">
                              확인 완료
                            </span>
                          </>
                        )}
                      </p>
                      <h3 className="font-semibold text-base text-[#382D3B] break-words">
                        {item.title}
                      </h3>
                      {item.note && (
                        <p className="text-sm text-[#615466] leading-relaxed">
                          {item.note}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteSubmission(item.id)}
                      aria-label={`${item.title} 삭제`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#A998AD] hover:text-[#C84B6E] hover:bg-[#FFF2F6] shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {item.imageDataUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: item.imageDataUrl!,
                          title: item.title,
                        })
                      }
                      className="block w-full max-w-xs overflow-hidden rounded-2xl border border-[#EAE0EC] hover:opacity-95 transition-opacity text-left"
                    >
                      <img
                        src={item.imageDataUrl}
                        alt={`${item.title} 숙제 사진`}
                        className="w-full h-40 object-cover"
                      />
                    </button>
                  )}

                  {!item.imageDataUrl && item.fileName && (
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF7FF] border border-[#E7DFF5] text-xs text-[#4C3F5E]">
                      <FileText className="w-4 h-4 text-[#6F63B8]" aria-hidden="true" />
                      <span>{item.fileName}</span>
                      {item.fileSizeLabel && (
                        <span className="text-[#867A98] tabular-nums">
                          ({item.fileSizeLabel})
                        </span>
                      )}
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleParentCheck(item.id)}
                      aria-pressed={item.parentChecked}
                      className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap border ${
                        item.parentChecked
                          ? 'bg-[#3D9970] text-white border-[#3D9970]'
                          : 'bg-white text-[#2B7A57] border-[#CBEBD8] hover:bg-[#EEF9F3]'
                      }`}
                    >
                      {item.parentChecked ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          참 잘했어요 도장 찍힘
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          보호자·선생님 확인 도장 찍기
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Fullscreen Image Preview Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#382D3B]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="숙제 사진 크게 보기"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#FFFDF9] rounded-3xl p-4 sm:p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-sm text-[#382D3B] truncate">
                {previewImage.title}
              </p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="사진 닫기"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#7D6C80] hover:bg-[#FAF1F6]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={previewImage.src}
              alt={previewImage.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl bg-[#FAF6F8]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
