import { beforeEach, describe, expect, it, vi } from 'vitest';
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
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders AIR Landing Hero in Daylight mode, enters Study Desk, and toggles Obsidian Dark', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    // Default theme is Daylight Paper
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    expect(
      await screen.findByText(/79 NCERT chapters and 7 full NEET-UG papers/i),
    ).toBeInTheDocument();
    expect(await screen.findByText(/79\/79 chapters · 1265 PYQs/i)).toBeInTheDocument();
    expect(screen.getByText('Physics')).toBeInTheDocument();
    expect(screen.getByText('Chemistry')).toBeInTheDocument();
    expect(screen.getByText('Botany')).toBeInTheDocument();
    expect(screen.getByText('Zoology')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enter Study Desk/i }));
    expect(
      await screen.findByText('Biotechnology: Principles and Processes'),
    ).toBeInTheDocument();

    const darkButtons = screen.getAllByRole('button', { name: /Switch to dark mode/i });
    fireEvent.click(darkButtons[0]);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('opens global Spotlight search modal via Search button and jumps to chapter', async () => {
    window.history.pushState({}, '', '/subjects/all');
    render(<App />);

    expect(await screen.findByText(/All Subjects \(79\)/i)).toBeInTheDocument();

    const searchBtn = screen.getAllByRole('button', { name: /Open Spotlight Search|Search chapters/i })[0];
    fireEvent.click(searchBtn);

    const dialog = await screen.findByRole('dialog');
    const spotlightInput = within(dialog).getByPlaceholderText(
      /Search chapters, subjects, or PYQ papers/i,
    );
    fireEvent.change(spotlightInput, { target: { value: 'Thermodynamics' } });
    expect((await within(dialog).findAllByText('Thermodynamics')).length).toBe(2);
  });

  it('supports cross-subject All search, Class filter, and Ready Only filter', async () => {
    localStorage.setItem('air_desk_entered_v1', '1');
    window.history.pushState({}, '', '/subjects/all');
    render(<App />);

    expect(await screen.findByText(/All Subjects \(79\)/i)).toBeInTheDocument();

    const globalSearch = screen.getByPlaceholderText(/Search all 79 NCERT chapters/i);
    fireEvent.change(globalSearch, { target: { value: 'Thermodynamics' } });
    expect(screen.getAllByText(/Thermodynamics/i).length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('tab', { name: 'PHY' }));
    const phySearch = await screen.findByPlaceholderText(/Search Physics chapters/i);
    fireEvent.change(phySearch, { target: { value: '' } });
    expect(await screen.findByText('Units and Measurements')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ready Only \(28\)/i }));
    expect(screen.getByText('Electrostatic Potential and Capacitance')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Class 12$/i }));
    expect(screen.getByText('Electrostatic Potential and Capacitance')).toBeInTheDocument();
    expect(screen.queryByText('Motion in a Straight Line')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'ZOO' }));
    expect(await screen.findByText('Human Reproduction')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search Zoology chapters/i);
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });
    expect(screen.getByText(/No matching chapters found/i)).toBeInTheDocument();
  });

  it('switches Synopsis, Interactive Capsule Deck/All, Mindmaps, Mastery, and PYQs in ChapterWorkspacePage', async () => {
    renderWithProviders('/chapter/biotechnology-principles-and-processes');

    expect(await screen.findByText(/2-Minute Revision Capsule/i)).toBeInTheDocument();
    expect(screen.getByText(/Top 10 NCERT Trap Lines/i)).toBeInTheDocument();

    // Step capsule flashcard deck forward & toggle to All Grid
    expect(screen.getByText(/^1\/\d+$/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next capsule fact/i }));
    expect(screen.getByText(/^2\/\d+$/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^All$/i }));

    fireEvent.click(screen.getByRole('button', { name: /Mastered/i }));
    expect(screen.getByRole('button', { name: /Mastered/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    fireEvent.click(screen.getByRole('tab', { name: /Mindmaps \(1\)/i }));
    expect(await screen.findByTestId('mermaid-mock')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /PYQs \(19\)/i }));
    expect(
      await screen.findByRole('button', { name: /Start Chapter PYQ Drill \(19 Qs\)/i }),
    ).toBeInTheDocument();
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
    expect(await screen.findByText(/2-Minute Revision Capsule/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Mastered/i }));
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

    const subView = renderWithProviders('/subjects/botany');
    expect(await screen.findByText('Biotechnology: Principles and Processes')).toBeInTheDocument();
    expect(await screen.findByText('1 attempt')).toBeInTheDocument();
    subView.unmount();

    renderWithProviders('/profile');
    expect(await screen.findByText('1/79')).toBeInTheDocument();
    expect(screen.getByText(/1 mastered · 0 revised/i)).toBeInTheDocument();
  });

  it('renders 4 authentic subject tabs in Full PYQ Exam mode', async () => {
    renderWithProviders('/test/full_pyq/2025');
    expect(await screen.findByRole('button', { name: 'Physics' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Chemistry' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Botany' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Zoology' })).toBeInTheDocument();
  });

  it('protects AdminPage for students, unlocks 5 CMS tabs including Question Bank, and persists Demo Admin changes', async () => {
    renderWithProviders('/admin');
    expect(await screen.findByText(/Admin Access Required/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enable Demo Admin Role/i }));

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
  });

  it('lists NEET-UG 2025 full PYQ paper (180/180) in TestsHubPage', async () => {
    renderWithProviders('/tests');
    expect(await screen.findByText('NEET-UG 2025 PYQ Paper')).toBeInTheDocument();
    expect(screen.getAllByText(/180 \/ 180 questions · 180 min/i).length).toBeGreaterThanOrEqual(7);
  });
});
