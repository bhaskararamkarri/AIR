import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { App } from '../../App';
import { AuthProvider } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { AdminPage } from '../AdminPage';
import { ChapterWorkspacePage } from '../ChapterWorkspacePage';
import { HomePage } from '../HomePage';
import { ProfilePage } from '../ProfilePage';
import { SubjectBrowserPage } from '../SubjectBrowserPage';
import { TestEnginePage } from '../TestEnginePage';
import { TestsHubPage } from '../TestsHubPage';

// Mock mermaid & reactflow canvas dependencies in jsdom so SVG/ResizeObserver don't error
vi.mock('../../components/portal/MermaidCanvas', () => ({
  MermaidCanvas: ({ code }: { code: string }) => (
    <div data-testid="mermaid-mock">{code.slice(0, 40)}</div>
  ),
}));

vi.mock('../../components/portal/ReactFlowCanvas', () => ({
  ReactFlowCanvas: ({ jsonText }: { jsonText: string }) => (
    <div data-testid="reactflow-mock">{jsonText.slice(0, 40)}</div>
  ),
}));

vi.mock('../../lib/supabase', () => ({
  isSupabaseConfigured: false,
  supabase: null,
}));

function renderWithProviders(initialEntry: string) {
  return render(
    <ThemeProvider>
      <AuthProvider>
        <MemoryRouter initialEntries={[initialEntry]}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/subjects/:subject" element={<SubjectBrowserPage />} />
            <Route path="/chapter/:slug" element={<ChapterWorkspacePage />} />
            <Route path="/tests" element={<TestsHubPage />} />
            <Route path="/test/:mode/:id" element={<TestEnginePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </ThemeProvider>,
  );
}

describe('AIR Portal End-to-End Integration Flows', () => {
  beforeAll(async () => {
    // Build the bundled fixtures before measuring UI updates on a cold checkout.
    await Promise.all([import('virtual:study-catalog'), import('../../lib/demoData')]);
  }, 30_000);
  beforeEach(() => {
    vi.stubEnv('VITE_ENABLE_DEMO_ROLES', 'true');
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('keeps an unconfigured installation signed out even with a saved demo admin role', async () => {
    vi.stubEnv('VITE_ENABLE_DEMO_ROLES', 'false');
    localStorage.setItem('neet_portal_demo_role', 'admin');
    renderWithProviders('/admin');
    expect(await screen.findByText('Admin Access Required')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Enable Demo Admin Role' })).toBeNull();
  });

  it('opens a chapter from Home in two taps and cycles Opentune themes cleanly', async () => {
    renderWithProviders('/');
    expect(screen.getByText(/0-day streak/i)).toBeVisible();
    const directory = screen.getByRole('navigation', { name: 'Subjects' });
    expect(within(directory).getAllByRole('link')).toHaveLength(4);
    fireEvent.click(within(directory).getByRole('link', { name: 'Physics' }));
    fireEvent.click(await screen.findByRole('link', { name: /Units and Measurements/ }));
    expect(await screen.findByRole('heading', { name: 'Lessons' })).toBeVisible();
    fireEvent.click(screen.getAllByRole('button', { name: /Switch to graphite mode/i })[0]);
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'graphite');
    fireEvent.click(screen.getAllByRole('button', { name: /Switch to oled mode/i })[0]);
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'oled');
    expect(localStorage.getItem('air_portal_theme_v1')).toBe('oled');
  });

  it('opens global search and distinguishes chapters with the same title', async () => {
    window.history.pushState({}, '', '/subjects/all');
    render(<App />);
    fireEvent.click(
      (await screen.findAllByRole('button', { name: /Open Spotlight Search|Search chapters/i }))[0],
    );
    const dialog = await screen.findByRole('dialog');
    fireEvent.input(await within(dialog).findByPlaceholderText('Search chapters, topics or papers'), {
      target: { value: 'Thermodynamics' },
    });
    expect(
      (await within(dialog).findAllByText('Thermodynamics', { exact: true })).length,
    ).toBeGreaterThanOrEqual(2);
    expect(within(dialog).getByText('Chapter · Physics / Class 11')).toBeVisible();
    expect(within(dialog).getByText('Chapter · Chemistry / Class 11')).toBeVisible();
  });

  it('opens the exact topic from global search and switches class within a subject', async () => {
    const view = renderWithProviders('/subjects/all?q=rounding+add');
    fireEvent.click(
      await screen.findByRole('link', { name: /Rounding in addition and subtraction/i }),
    );
    await waitFor(() => expect(document.activeElement?.id).toBe('rounding-add-sub'));
    view.unmount();
    renderWithProviders('/subjects/physics');
    fireEvent.click(await screen.findByRole('link', { name: /Class 12/ }));
    expect(screen.getByText(/Semiconductor Electronics/)).toBeVisible();
    expect(screen.queryByText('Motion in a Straight Line')).toBeNull();
    fireEvent.input(screen.getByRole('searchbox'), { target: { value: 'nonexistent' } });
    expect(screen.getByText(/No matches for/)).toBeVisible();
  });

  it('keeps revision cards, maps, progress and practice accessible from chapter contents', async () => {
    renderWithProviders('/chapter/biotechnology-principles-and-processes');
    fireEvent.click(await screen.findByRole('link', { name: 'Slides' }));
    expect(await screen.findByText('Slides for this chapter are coming soon.')).toBeVisible();
    fireEvent.click(await screen.findByRole('link', { name: 'Revision' }));
    fireEvent.click(screen.getByText('Revision cards and common mistakes'));
    expect(await screen.findByText(/2-Minute Revision Capsule/i)).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: /Next capsule fact/i }));
    expect(screen.getByText(/^2\/\d+$/)).toBeVisible();
    fireEvent.click(screen.getByRole('radio', { name: 'All' }));
    fireEvent.click(screen.getByText(/Mind maps \(1\)/));
    expect(await screen.findByTestId('mermaid-mock')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Chapter progress'), { target: { value: 'mastered' } });
    fireEvent.click(screen.getByRole('link', { name: 'Practice' }));
    expect(await screen.findByRole('link', { name: 'Start practice' })).toHaveAttribute(
      'href',
      expect.stringContaining('instant=1'),
    );
  });

  it('requires submit confirmation in TestEnginePage and allows reviewing attempt from ProfilePage', async () => {
    const view = renderWithProviders(
      '/test/chapter_drill/11111111-1111-4111-8111-111111111101?instant=1',
    );

    expect(await screen.findByText(/Polymerase Chain Reaction/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('radio')[1]);

    expect(await screen.findByText(/NCERT Explanation \(Correct: Option B\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText(/Submit Exam\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Confirm Submit' }));
    expect(await screen.findByText(/Test Summary/i)).toBeInTheDocument();
    expect(screen.getByText(/Review Wrong & Unattempted/i)).toBeInTheDocument();

    view.unmount();

    renderWithProviders('/profile');
    expect(await screen.findByText(/Course completion/i)).toBeInTheDocument();
    expect(screen.getByText(/30-Day Attendance/i)).toBeInTheDocument();
    expect(screen.getByText(/Exam accuracy trend/i)).toBeInTheDocument();
    expect(await screen.findByText(/Daily streak & consistency/i)).toBeInTheDocument();
    expect((await screen.findAllByText('1 day', { selector: 'p' })).length).toBe(2);
    expect(screen.getByText(/Attended today/i)).toBeInTheDocument();
    expect(await screen.findByText(/What to improve/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/Subject performance & syllabus completion/i),
    ).toBeInTheDocument();
    expect(await screen.findByText('1 attempt')).toBeInTheDocument();

    const attemptButtons = screen
      .getAllByRole('button')
      .filter((btn) => btn.textContent?.includes('Biotechnology: Principles and Processes'));
    expect(attemptButtons.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(attemptButtons[0]);
    expect(await screen.findByText(/Back to Profile & History/i)).toBeInTheDocument();
    expect(await screen.findByText(/Test Summary/i)).toBeInTheDocument();
  });

  it('tracks completed chapters and displays chapter attempt count in SubjectBrowserPage', async () => {
    const chView = renderWithProviders('/chapter/biotechnology-principles-and-processes');
    fireEvent.change(await screen.findByLabelText('Chapter progress'), {
      target: { value: 'mastered' },
    });
    chView.unmount();

    const testView = renderWithProviders(
      '/test/chapter_drill/11111111-1111-4111-8111-111111111101?instant=1',
    );
    expect(await screen.findByText(/Polymerase Chain Reaction/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Confirm Submit' }));
    expect(await screen.findByText(/Test Summary/i)).toBeInTheDocument();
    testView.unmount();

    const subView = renderWithProviders('/subjects/botany?class=12');
    expect(await screen.findByText('Biotechnology: Principles and Processes')).toBeInTheDocument();
    expect(await screen.findByText('mastered')).toBeInTheDocument();
    subView.unmount();

    renderWithProviders('/profile?tab=settings');
    expect((await screen.findAllByText('1/79')).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/1 mastered · 0 revised/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Upload photo/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Study bio \/ mantra/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '90 Q' }));
    expect(await screen.findByText(/Daily practice target set to 90 questions\/day/i)).toBeInTheDocument();
  });

  it('renders 4 authentic subject tabs in Full PYQ Exam mode', async () => {
    renderWithProviders('/test/full_pyq/2025');
    expect(await screen.findByRole('button', { name: 'Physics' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Chemistry' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Botany' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Zoology' })).toBeInTheDocument();
  });

  it('protects AdminPage for students, unlocks all 6 Admin Console modules and chapter CMS tabs', async () => {
    renderWithProviders('/admin');
    expect(await screen.findByText(/Admin Access Required/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enable Demo Admin Role/i }));

    const moduleNav = await screen.findByRole('navigation', { name: 'Admin Console modules' });
    expect(within(moduleNav).getByRole('button', { name: 'Overview' })).toBeInTheDocument();
    expect(within(moduleNav).getByRole('button', { name: 'Users' })).toBeInTheDocument();
    expect(within(moduleNav).getByRole('button', { name: 'Plans' })).toBeInTheDocument();
    expect(within(moduleNav).getByRole('button', { name: 'Syllabus' })).toBeInTheDocument();
    expect(within(moduleNav).getByRole('button', { name: 'Q-Bank' })).toBeInTheDocument();
    expect(within(moduleNav).getByRole('button', { name: 'Access' })).toBeInTheDocument();

    fireEvent.click(within(moduleNav).getByRole('button', { name: 'Users' }));
    const userRow = (await screen.findByText('Kavuri Pavan Sai')).closest('button');
    expect(userRow).not.toBeNull();
    const rowAvatar = userRow?.firstElementChild as HTMLElement | null;
    expect(rowAvatar).not.toBeNull();
    expect(rowAvatar?.style.width).toBe('34px');
    expect(rowAvatar?.style.height).toBe('34px');
    expect(rowAvatar?.style.flexGrow).toBe('0');
    expect(rowAvatar?.style.flexShrink).toBe('0');
    expect(rowAvatar?.style.flexBasis).toBe('auto');

    fireEvent.click(within(moduleNav).getByRole('button', { name: 'Syllabus' }));
    fireEvent.click(await screen.findByRole('button', { name: /Units and Measurements/ }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Chapters' })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: 'Synopsis' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mindmaps' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bulk PYQs' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Question Bank' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Bulk PYQs' }));
    fireEvent.click(screen.getByRole('button', { name: /Load Sample JSON/i }));
    expect(
      await screen.findByText(/Schema Valid: 1 question\(s\) ready for bulk insert/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Question Bank' }));
    expect(await screen.findByText(/Browse & Edit Questions/i)).toBeInTheDocument();
    expect(screen.getByText(/Reported Issues/i)).toBeInTheDocument();

    fireEvent.click(within(moduleNav).getByRole('button', { name: 'Access' }));
    expect(await screen.findByText(/Subscription Feature Gates/i)).toBeInTheDocument();
    expect(screen.getByText(/User Roles & Account Suspension/i)).toBeInTheDocument();
  });

  it('separates full and partial papers and passes the partial year to practice', async () => {
    renderWithProviders('/tests');
    fireEvent.click(await screen.findByRole('link', { name: /Previous-year papers/ }));
    expect(await screen.findByRole('heading', { name: 'Partial papers' })).toBeVisible();
    expect(screen.getByRole('link', { name: /NEET 2025/ })).toHaveTextContent('180 questions');
    fireEvent.click(screen.getByRole('link', { name: /NEET 2018/ }));
    expect(screen.queryByText('Start timed paper')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Practise available questions' }));
    expect(await screen.findByText('Questions from NEET 2018')).toBeVisible();
  });
});
