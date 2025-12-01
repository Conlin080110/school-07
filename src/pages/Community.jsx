import React, { useEffect, useState } from "react";

const STORAGE_KEY = "communityPosts_v1";

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr;
  } catch {
    return [];
  }
}

function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {
    console.error("save error", e);
  }
}

function formatDate(ts) {
  const d = new Date(ts);
  const MM = String(d.getMonth() + 1).padStart(2, "0");
  const DD = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${MM}/${DD} ${hh}:${mm}`;
}

function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [view, setView] = useState("list"); // list | write | detail
  const [selectedId, setSelectedId] = useState(null);

  // write form
  const [writeTitle, setWriteTitle] = useState("");
  const [writeNick, setWriteNick] = useState("");
  const [writeContent, setWriteContent] = useState("");

  // comment form
  const [commentNick, setCommentNick] = useState("");
  const [commentContent, setCommentContent] = useState("");

  useEffect(() => {
    setPosts(loadPosts());
  }, []);

  const handleWriteClick = () => {
    setWriteTitle("");
    setWriteNick("");
    setWriteContent("");
    setView("write");
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    const title = writeTitle.trim();
    const content = writeContent.trim();
    if (!title || !content) {
      alert("제목과 내용을 입력해주세요.");
      return;
    }
    const nick = writeNick.trim() || "익명";
    const now = Date.now();
    const newPost = {
      id: now,
      title,
      content,
      nick,
      createdAt: now,
      views: 0,
      comments: [],
    };
    const newPosts = [newPost, ...posts];
    setPosts(newPosts);
    savePosts(newPosts);
    setSelectedId(newPost.id);
    setView("detail");
  };

  const openPost = (id) => {
    const newPosts = posts.map((p) =>
      p.id === id ? { ...p, views: (p.views || 0) + 1 } : p
    );
    setPosts(newPosts);
    savePosts(newPosts);
    setSelectedId(id);
    setView("detail");
  };

  const selectedPost = posts.find((p) => p.id === selectedId) || null;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!selectedPost) return;
    const content = commentContent.trim();
    if (!content) return;
    const nick = (commentNick || "").trim() || "익명";
    const now = Date.now();
    const newComment = {
      id: now,
      nick,
      content,
      createdAt: now,
    };
    const newPosts = posts.map((p) =>
      p.id === selectedPost.id
        ? { ...p, comments: [...(p.comments || []), newComment] }
        : p
    );
    setPosts(newPosts);
    savePosts(newPosts);
    setCommentContent("");
  };

  const handleBackToList = () => {
    setView("list");
    setSelectedId(null);
  };

  return (
    <div className="card community-card">
      {view === "list" && (
        <>
          <div className="community-header">
            <h2>새롬고 커뮤니티</h2>
            <button className="primary-btn" onClick={handleWriteClick}>
              ✏️ 새 글 쓰기
            </button>
          </div>
          <p className="card-subtitle">
            학교 이야기, 정보 공유, 잡담 등 자유롭게 올리는 게시판입니다.
          </p>

          <div className="board-wrapper">
            <table className="board-table">
              <thead>
                <tr>
                  <th className="col-no">번호</th>
                  <th>제목</th>
                  <th className="col-nick">글쓴이</th>
                  <th className="col-date">작성일</th>
                  <th className="col-views">조회</th>
                </tr>
              </thead>
              <tbody>
                {posts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty-row">
                      아직 작성된 글이 없습니다. 첫 글을 남겨보세요!
                    </td>
                  </tr>
                )}
                {posts.map((post, idx) => (
                  <tr
                    key={post.id}
                    className="board-row"
                    onClick={() => openPost(post.id)}
                  >
                    <td>{posts.length - idx}</td>
                    <td className="col-title">
                      <span className="title-text">{post.title}</span>
                      {post.comments && post.comments.length > 0 && (
                        <span className="comment-count">
                          [{post.comments.length}]
                        </span>
                      )}
                    </td>
                    <td>{post.nick}</td>
                    <td>{formatDate(post.createdAt)}</td>
                    <td>{post.views || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {view === "write" && (
        <>
          <div className="community-header">
            <h2>글 쓰기</h2>
            <button className="ghost-btn" onClick={handleBackToList}>
              ← 목록
            </button>
          </div>
          <form className="write-form" onSubmit={handleSubmitPost}>
            <div className="form-row">
              <label className="form-label">
                제목
                <input
                  className="form-input"
                  value={writeTitle}
                  onChange={(e) => setWriteTitle(e.target.value)}
                  placeholder="제목을 입력하세요"
                />
              </label>
            </div>
            <div className="form-row inline">
              <label className="form-label small">
                닉네임
                <input
                  className="form-input"
                  value={writeNick}
                  onChange={(e) => setWriteNick(e.target.value)}
                  placeholder="익명"
                />
              </label>
            </div>
            <div className="form-row">
              <label className="form-label">
                내용
                <textarea
                  className="form-textarea"
                  value={writeContent}
                  onChange={(e) => setWriteContent(e.target.value)}
                  placeholder="내용을 입력하세요"
                />
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="ghost-btn" onClick={handleBackToList}>
                취소
              </button>
              <button type="submit" className="primary-btn">
                등록
              </button>
            </div>
          </form>
        </>
      )}

      {view === "detail" && selectedPost && (
        <>
          <div className="community-header">
            <h2 className="post-title">{selectedPost.title}</h2>
            <button className="ghost-btn" onClick={handleBackToList}>
              ← 목록
            </button>
          </div>

          <div className="post-meta">
            <span className="meta-nick">{selectedPost.nick}</span>
            <span className="meta-dot">·</span>
            <span>{formatDate(selectedPost.createdAt)}</span>
            <span className="meta-dot">·</span>
            <span>조회 {selectedPost.views || 0}</span>
          </div>

          <div className="post-content">
            {selectedPost.content.split("\n").map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          <div className="comment-section">
            <h3>
              댓글{" "}
              <span className="comment-badge">
                {selectedPost.comments ? selectedPost.comments.length : 0}
              </span>
            </h3>
            <form className="comment-form" onSubmit={handleAddComment}>
              <div className="comment-row">
                <input
                  className="comment-nick"
                  placeholder="닉네임 (선택)"
                  value={commentNick}
                  onChange={(e) => setCommentNick(e.target.value)}
                />
                <input
                  className="comment-input"
                  placeholder="댓글을 입력하세요"
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                />
                <button type="submit" className="comment-btn">
                  등록
                </button>
              </div>
            </form>

            <ul className="comment-list">
              {(!selectedPost.comments || selectedPost.comments.length === 0) && (
                <li className="comment-empty">첫 댓글을 남겨보세요.</li>
              )}
              {selectedPost.comments &&
                selectedPost.comments.map((c) => (
                  <li key={c.id} className="comment-item">
                    <div className="comment-top">
                      <span className="comment-nick-text">{c.nick}</span>
                      <span className="comment-date">
                        {formatDate(c.createdAt)}
                      </span>
                    </div>
                    <div className="comment-body">{c.content}</div>
                  </li>
                ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default CommunityPage;
