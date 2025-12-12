import { useMemo, useState } from "react";

export default function Reports() {
  // BACKEND: Replace with GET /api/social to fetch public posts
  const initial = useMemo(
    () => [
      { id: 21, postId: "S0012", district: "Kamrup", platform: "Twitter", content: "Dirty water complaints.", sentiment: "Negative", reach: 1200, timeStamp: "2025-09-20T18:00:00.000Z", replies: [] },
      { id: 30, postId: "S0200", district: "Dibrugarh", platform: "Facebook", content: "Awareness camp about hygiene.", sentiment: "Positive", reach: 500, timeStamp: "2025-09-23T12:00:00.000Z", replies: [] },
    ],
    []
  );
  const [posts, setPosts] = useState(initial);
  const [replyText, setReplyText] = useState("");
  const [activeId, setActiveId] = useState(null);

  const submitReply = (post) => {
    // BACKEND: POST /api/social/reply { postId, reply }
    const next = posts.map((p) =>
      p.id === post.id ? { ...p, replies: [{ text: replyText, at: new Date().toISOString() }, ...p.replies] } : p
    );
    setPosts(next);
    setReplyText("");
    setActiveId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <img src="/logo-final.png" alt="Logo" className="h-8 w-8 object-contain" onError={(e)=>{e.currentTarget.style.display='none'}} />
        <h2 className="text-2xl font-semibold">Public Reports Inbox</h2>
      </div>

      <div className="space-y-4">
        {posts.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow p-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-slate-700">{p.platform} • {p.district}</div>
              <div className="text-xs text-slate-500">{new Date(p.timeStamp).toLocaleString()}</div>
            </div>
            <div className="mt-2 text-slate-800">{p.content}</div>
            <div className="mt-1 text-xs text-slate-500">Sentiment: {p.sentiment} • Reach: {p.reach}</div>

            <div className="mt-3 flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm rounded bg-sky-600 text-white hover:bg-sky-700" onClick={() => setActiveId(p.id)}>Reply</button>
            </div>

            {activeId === p.id && (
              <div className="mt-2 flex items-center gap-2">
                <input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  className="flex-1 px-3 py-2 border rounded"
                />
                <button className="px-3 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => submitReply(p)}>Send</button>
                <button className="px-3 py-2 rounded bg-slate-200 text-slate-700 hover:bg-slate-300" onClick={() => setActiveId(null)}>Cancel</button>
              </div>
            )}

            {p.replies.length > 0 && (
              <div className="mt-3 border-t pt-2">
                <div className="text-sm font-semibold mb-1">Replies</div>
                <ul className="space-y-1">
                  {p.replies.map((r, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-center justify-between">
                      <span>{r.text}</span>
                      <span className="text-xs text-slate-500">{new Date(r.at).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
