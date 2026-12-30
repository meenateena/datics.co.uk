import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Plus,
  Search,
  Send,
  ThumbsUp,
  X,
} from 'lucide-react';

type ForumTopic = 'All' | 'Power BI' | 'DAX' | 'SQL Server' | 'Microsoft Fabric';

interface ForumReply {
  id: string;
  author: string;
  postedAt: string;
  body: string;
}

interface ForumThread {
  id: string;
  title: string;
  topic: Exclude<ForumTopic, 'All'>;
  author: string;
  postedAt: string;
  body: string;
  votes: number;
  replies: ForumReply[];
}

const STORAGE_KEY = 'datics_forum_threads_v2';
const VOTES_KEY = 'datics_forum_votes_v2';

const FORUM_TOPICS: ForumTopic[] = [
  'All',
  'Power BI',
  'DAX',
  'SQL Server',
  'Microsoft Fabric',
];

const INITIAL_THREADS: ForumThread[] = [];

function loadThreads(): ForumThread[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ForumThread[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return INITIAL_THREADS;
}

function loadVotedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(VOTES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return [];
}

export default function ForumSection() {
  const [threads, setThreads] = useState<ForumThread[]>(loadThreads);
  const [votedIds, setVotedIds] = useState<string[]>(loadVotedIds);
  const [topic, setTopic] = useState<ForumTopic>('All');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // New discussion form state
  const [newOpen, setNewOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newTopic, setNewTopic] = useState<Exclude<ForumTopic, 'All'>>('Power BI');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newError, setNewError] = useState('');

  // Reply state keyed by thread id
  const [replyDrafts, setReplyDrafts] = useState<Record<string, { author: string; body: string }>>({});
  const [replyError, setReplyError] = useState<Record<string, string>>({});

  const saveThreads = (next: ForumThread[]) => {
    setThreads(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleToggleVote = (id: string) => {
    const already = votedIds.includes(id);
    const nextVotes = already ? votedIds.filter((v) => v !== id) : [...votedIds, id];
    setVotedIds(nextVotes);
    try {
      window.localStorage.setItem(VOTES_KEY, JSON.stringify(nextVotes));
    } catch {
      // Ignore storage quota errors
    }
    const nextThreads = threads.map((t) =>
      t.id === id ? { ...t, votes: Math.max(0, t.votes + (already ? -1 : 1)) } : t
    );
    saveThreads(nextThreads);
  };

  const handleCreateThread = (e: FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newTitle.trim() || !newBody.trim()) {
      setNewError('Please enter your name, question title, and details.');
      return;
    }

    const created: ForumThread = {
      id: `th-${Date.now()}`,
      title: newTitle.trim(),
      topic: newTopic,
      author: newAuthor.trim(),
      postedAt: 'Just now',
      body: newBody.trim(),
      votes: 1,
      replies: [],
    };

    saveThreads([created, ...threads]);
    setExpandedId(created.id);
    setTopic('All');
    setSearch('');
    setNewAuthor('');
    setNewTitle('');
    setNewBody('');
    setNewError('');
    setNewOpen(false);
  };

  const handlePostReply = (e: FormEvent, threadId: string) => {
    e.preventDefault();
    const draft = replyDrafts[threadId] ?? { author: '', body: '' };
    if (!draft.author.trim() || !draft.body.trim()) {
      setReplyError((prev) => ({
        ...prev,
        [threadId]: 'Please enter your name and reply.',
      }));
      return;
    }

    const reply: ForumReply = {
      id: `rep-${Date.now()}`,
      author: draft.author.trim(),
      postedAt: 'Just now',
      body: draft.body.trim(),
    };

    const nextThreads = threads.map((t) =>
      t.id === threadId ? { ...t, replies: [...t.replies, reply] } : t
    );
    saveThreads(nextThreads);
    setReplyDrafts((prev) => ({ ...prev, [threadId]: { author: '', body: '' } }));
    setReplyError((prev) => ({ ...prev, [threadId]: '' }));
  };

  const filteredThreads = useMemo(() => {
    const query = search.trim().toLowerCase();
    return threads.filter((t) => {
      const topicMatch = topic === 'All' || t.topic === topic;
      const searchMatch =
        !query ||
        t.title.toLowerCase().includes(query) ||
        t.body.toLowerCase().includes(query) ||
        t.topic.toLowerCase().includes(query);
      return topicMatch && searchMatch;
    });
  }, [threads, topic, search]);

  return (
    <section
      id="forum"
      className="py-12 sm:py-16 lg:py-20 bg-[#E4E8FA] border-b border-[#C7CFF0]"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Full-width unified section header */}
        <div className="w-full mb-8 sm:mb-9 pb-5 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2">
            Q&amp;A &amp; discussions
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.5rem,2.9vw,3.45rem)] w-full lg:whitespace-nowrap">
            Community forum
          </h2>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-slate-700">
              Share real Power BI, DAX, SQL, and Fabric questions and read practical answers from peers.
            </p>
            <button
              type="button"
              onClick={() => setNewOpen((prev) => !prev)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {newOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Start Discussion</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Start Discussion Form */}
        {newOpen && (
          <form
            onSubmit={handleCreateThread}
            className="mb-8 bg-white rounded-2xl overflow-hidden shadow-[0_18px_42px_-16px_rgba(9,18,79,0.22)]"
          >
            <div className="bg-[#09124f] px-6 sm:px-8 py-4">
              <h3 className="font-display text-lg font-bold text-white">
                Start a new discussion
              </h3>
              <p className="text-xs text-indigo-200/90 mt-0.5">
                Post a question or tip. Entries are saved locally in this browser.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="forum-author" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="forum-author"
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(newError && !newAuthor.trim())}
                    aria-describedby={newError ? 'forum-new-error' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0]"
                  />
                </div>
                <div>
                  <label htmlFor="forum-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Topic
                  </label>
                  <select
                    id="forum-topic"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as Exclude<ForumTopic, 'All'>)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 focus:bg-white focus:border-[#283eb0]"
                  >
                    <option>Power BI</option>
                    <option>DAX</option>
                    <option>SQL Server</option>
                    <option>Microsoft Fabric</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="forum-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Question title *
                </label>
                <input
                  id="forum-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. How to filter a measure by the previous completed week in DAX?"
                  aria-invalid={Boolean(newError && !newTitle.trim())}
                  aria-describedby={newError ? 'forum-new-error' : undefined}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0]"
                />
              </div>

              <div>
                <label htmlFor="forum-body" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Details *
                </label>
                <textarea
                  id="forum-body"
                  rows={3}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Describe your table setup, formula, or error message..."
                  aria-invalid={Boolean(newError && !newBody.trim())}
                  aria-describedby={newError ? 'forum-new-error' : undefined}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 resize-y focus:bg-white focus:border-[#283eb0]"
                />
              </div>

              {newError && (
                <p id="forum-new-error" role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{newError}</span>
                </p>
              )}

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setNewOpen(false);
                    setNewError('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#09124f] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer"
                >
                  Publish Question
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Filter & Search Toolbar (only shown once discussions exist) */}
        {threads.length > 0 && (
          <div className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter forum discussions by topic"
              className="flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 bg-white/85 border border-[#C5CEF0] rounded-lg w-full sm:w-fit overflow-x-auto [&::-webkit-scrollbar]:hidden"
            >
              {FORUM_TOPICS.map((item) => {
                const active = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTopic(item)}
                    className={`px-3.5 min-h-[40px] py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#09124f] text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-[#09124f]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="forum-search" className="sr-only">
                Search discussions
              </label>
              <input
                id="forum-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-10 pr-3.5 py-2 text-sm bg-white border border-[#C5CEF0] rounded-lg text-slate-900 placeholder:text-slate-500 focus:border-[#283eb0]"
              />
            </div>
          </div>
        )}

        {/* Thread List / Clean Empty State */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_14px_36px_-16px_rgba(9,18,79,0.18)] divide-y divide-[#E3E7F7]">
          {threads.length === 0 ? (
            <div className="py-12 px-6 text-center flex flex-col items-center">
              <div
                className="w-11 h-11 rounded-full bg-[#ECEFFD] text-[#24389c] flex items-center justify-center mb-3"
                aria-hidden="true"
              >
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09124f]">
                No discussions yet
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 max-w-md">
                Be the first to start a conversation on Power BI, DAX, SQL Server, or Microsoft Fabric.
              </p>
              {!newOpen && (
                <button
                  type="button"
                  onClick={() => setNewOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Start Discussion</span>
                </button>
              )}
            </div>
          ) : filteredThreads.length === 0 ? (
            <div className="py-12 px-6 text-center text-sm text-slate-600">
              No discussions match your filter. Try another topic or start a new discussion.
            </div>
          ) : (
            filteredThreads.map((thread) => {
              const isExpanded = expandedId === thread.id;
              const isVoted = votedIds.includes(thread.id);
              const draft = replyDrafts[thread.id] ?? { author: '', body: '' };
              const err = replyError[thread.id] ?? '';

              return (
                <div key={thread.id}>
                  <div className="p-5 sm:px-7 sm:py-5 flex items-start gap-4 hover:bg-[#F7F8FE] transition-colors">
                    {/* Upvote button */}
                    <button
                      type="button"
                      onClick={() => handleToggleVote(thread.id)}
                      aria-pressed={isVoted}
                      aria-label={`Upvote "${thread.title}"`}
                      className={`w-12 py-2 rounded-lg flex flex-col items-center justify-center shrink-0 border transition-colors cursor-pointer ${
                        isVoted
                          ? 'bg-[#09124f] border-[#09124f] text-white'
                          : 'bg-[#F4F6FE] border-[#CFD6F0] text-[#09124f] hover:border-[#283eb0]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="font-mono text-xs font-semibold tabular-nums mt-1">
                        {thread.votes}
                      </span>
                    </button>

                    {/* Question summary & expand trigger */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedId(isExpanded ? null : thread.id)}
                      className="flex-1 text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-semibold text-[#24389c]">{thread.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thread.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thread.postedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <MessageSquare className="w-3 h-3" aria-hidden="true" />
                          {thread.replies.length}{' '}
                          {thread.replies.length === 1 ? 'reply' : 'replies'}
                        </span>
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#09124f] leading-snug mt-1.5">
                        {thread.title}
                      </h3>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : thread.id)}
                      aria-label={isExpanded ? 'Collapse discussion' : 'Expand discussion'}
                      className="w-9 h-9 rounded-lg text-slate-600 hover:bg-[#ECEFFD] hover:text-[#09124f] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Expanded thread body + replies + reply composer */}
                  {isExpanded && (
                    <div className="bg-[#F6F8FE] border-t border-[#E3E7F7] px-5 sm:px-7 py-5 sm:pl-[88px] space-y-5">
                      <p className="text-[14.5px] leading-relaxed text-slate-700 max-w-[76ch]">
                        {thread.body}
                      </p>

                      {thread.replies.length > 0 && (
                        <div className="space-y-3 pt-3 border-t border-[#DCE1F4]">
                          {thread.replies.map((reply) => (
                            <div key={reply.id} className="pb-3 border-b border-[#E5E9F8] last:border-b-0 last:pb-0">
                              <p className="text-xs font-medium text-slate-600 flex items-center gap-2">
                                <span className="font-semibold text-[#09124f]">{reply.author}</span>
                                <span aria-hidden="true">·</span>
                                <span>{reply.postedAt}</span>
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 max-w-[76ch]">
                                {reply.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply form */}
                      <form
                        onSubmit={(e) => handlePostReply(e, thread.id)}
                        className="pt-3 border-t border-[#DCE1F4] space-y-3 max-w-2xl"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={draft.author}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [thread.id]: { ...draft, author: e.target.value },
                              }))
                            }
                            placeholder="Your name"
                            aria-label="Your name"
                            aria-invalid={Boolean(err && !draft.author.trim())}
                            aria-describedby={err ? `reply-err-${thread.id}` : undefined}
                            className="px-3 py-2 text-sm bg-white border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-500 focus:border-[#283eb0]"
                          />
                          <input
                            type="text"
                            value={draft.body}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [thread.id]: { ...draft, body: e.target.value },
                              }))
                            }
                            placeholder="Add a helpful answer or follow-up..."
                            aria-label="Reply message"
                            aria-invalid={Boolean(err && !draft.body.trim())}
                            aria-describedby={err ? `reply-err-${thread.id}` : undefined}
                            className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-500 focus:border-[#283eb0]"
                          />
                        </div>
                        {err && (
                          <p id={`reply-err-${thread.id}`} role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{err}</span>
                          </p>
                        )}
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Post Reply</span>
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
