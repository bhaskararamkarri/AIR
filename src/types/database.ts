export type Subject = 'physics' | 'chemistry' | 'botany' | 'zoology';
export type ClassLevel = 11 | 12;
export type UserRole = 'student' | 'admin';
export type MindmapType = 'mermaid' | 'reactflow' | 'image' | 'pdf';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type TestMode = 'full_pyq' | 'chapter_drill';
export type ChapterProgressStatus = 'unread' | 'reading' | 'revised' | 'mastered';
export type BookmarkSource = 'manual' | 'mistake';
export type QuestionReportReason =
  | 'wrong_answer'
  | 'typo_or_formula'
  | 'out_of_syllabus'
  | 'diagram_missing'
  | 'other';
export type QuestionReportStatus = 'open' | 'resolved' | 'dismissed';

export interface ChapterProgress {
  user_id: string;
  chapter_id: string;
  status: ChapterProgressStatus;
  updated_at: string;
}

export interface QuestionBookmark {
  user_id: string;
  question_id: string;
  source: BookmarkSource;
  created_at: string;
}

export interface QuestionReport {
  id: string;
  user_id: string | null;
  question_id: string;
  reason: QuestionReportReason;
  details: string;
  status: QuestionReportStatus;
  created_at: string;
}

export type PrepTrack = '' | 'class_11' | 'class_12' | 'dropper';

export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  target_year: number | null;
  avatar_url?: string | null;
  bio?: string | null;
  prep_track?: PrepTrack | null;
  daily_goal?: number | null;
  is_suspended?: boolean | null;
  created_at: string;
}

export type SubscriptionTier = 'free' | 'plus' | 'pro';
export type FeatureGateKey = 'slides' | 'mindmaps' | 'full_pyq_mocks' | 'unlimited_practice';

export interface FeatureGateConfig {
  feature_key: FeatureGateKey;
  required_tier: SubscriptionTier;
  updated_at?: string;
}

export interface AdminUserSummary {
  id: string;
  user_id?: string;
  full_name: string | null;
  avatar_url?: string | null;
  bio?: string | null;
  prep_track?: PrepTrack | null;
  daily_goal?: number | null;
  email: string | null;
  phone: string | null;
  role: UserRole;
  target_year: number | null;
  is_suspended: boolean;
  tier: SubscriptionTier;
  expires_at: string | null;
  subscription_notes?: string | null;
  notes?: string | null;
  attempt_count?: number;
  attempts_count?: number;
  last_sign_in_at: string | null;
  created_at: string;
}

export interface Chapter {
  id: string;
  subject: Subject;
  class_level: ClassLevel;
  chapter_number: number;
  title: string;
  slug: string;
  is_published: boolean;
}

export interface ChapterWithCounts extends Chapter {
  has_synopsis: boolean;
  mindmap_count: number;
  question_count: number;
}

export interface Synopsis {
  id: string;
  chapter_id: string;
  markdown_content: string;
  trap_lines: string[];
  revision_capsule: string[];
  updated_at: string;
}

export interface Mindmap {
  id: string;
  chapter_id: string;
  title: string;
  type: MindmapType;
  code_or_json: string | null;
  file_url: string | null;
  created_at: string;
}

export interface Question {
  id: string;
  chapter_id: string;
  subject: Subject;
  pyq_year: number | null;
  question_text: string;
  image_url: string | null;
  options: [string, string, string, string];
  correct_index: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
}

export interface TestAttemptResponse {
  position?: number;
  selected_index: number | null;
  marked_for_review: boolean;
  visited: boolean;
}

export type TestResponseMap = Record<string, TestAttemptResponse>;

export interface TestAttempt {
  id: string;
  user_id: string;
  mode: TestMode;
  reference_id: string;
  score: number;
  max_score: number;
  accuracy: number;
  time_taken_sec: number;
  responses: TestResponseMap;
  created_at: string;
}

export interface BulkQuestionInput {
  subject: Subject;
  pyq_year?: number | null;
  question_text: string;
  image_url?: string | null;
  options: string[];
  correct_index: number;
  explanation: string;
  difficulty?: Difficulty;
}

export type PaletteStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export const SUBJECT_META: Record<
  Subject,
  {
    label: string;
    short: string;
    code: string;
    dotColor: string;
    tintBg: string;
    tintBorder: string;
    accent: string;
    badgeBg: string;
    border: string;
  }
> = {
  physics: {
    label: 'Physics',
    short: 'PHY',
    code: 'PHY',
    dotColor: '#2563EB',
    tintBg: 'rgba(37, 99, 235, 0.06)',
    tintBorder: 'rgba(37, 99, 235, 0.18)',
    accent: 'text-[var(--text-secondary)]',
    badgeBg: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    border: 'border-[var(--border-subtle)]',
  },
  chemistry: {
    label: 'Chemistry',
    short: 'CHEM',
    code: 'CHM',
    dotColor: '#D97706',
    tintBg: 'rgba(217, 119, 6, 0.06)',
    tintBorder: 'rgba(217, 119, 6, 0.18)',
    accent: 'text-[var(--text-secondary)]',
    badgeBg: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    border: 'border-[var(--border-subtle)]',
  },
  botany: {
    label: 'Botany',
    short: 'BOT',
    code: 'BOT',
    dotColor: '#059669',
    tintBg: 'rgba(5, 150, 105, 0.06)',
    tintBorder: 'rgba(5, 150, 105, 0.18)',
    accent: 'text-[var(--text-secondary)]',
    badgeBg: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    border: 'border-[var(--border-subtle)]',
  },
  zoology: {
    label: 'Zoology',
    short: 'ZOO',
    code: 'ZOO',
    dotColor: '#E11D48',
    tintBg: 'rgba(225, 29, 72, 0.06)',
    tintBorder: 'rgba(225, 29, 72, 0.18)',
    accent: 'text-[var(--text-secondary)]',
    badgeBg: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    border: 'border-[var(--border-subtle)]',
  },
};
