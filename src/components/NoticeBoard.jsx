
import { Bell } from "lucide-react";

function NoticeBoard({ notices = [] }) {
  return (
    <section className="notice-board">
      <h2><Bell size={20} /> Latest Announcements</h2>
      {notices.length ? notices.map((notice) => (
        <article key={notice._id || notice.id} className="notice-item">
          <h3>{notice.title}</h3>
          <p>{notice.message || notice.description}</p>
        </article>
      )) : <p>No announcements available right now.</p>}
    </section>
  );
}

export default NoticeBoard;
