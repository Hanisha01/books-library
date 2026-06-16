import { useSelector } from "react-redux";

function Achievements() {
  const readingList = useSelector((state) => state.readingList);
  
  const readBooksCount = readingList.filter(book => book.status === "Read").length;
  const points = readBooksCount * 100;
  const level = Math.floor(points / 500) + 1;

  const badges = [
    { id: 1, name: "First Blood", req: 1, icon: "🥉", desc: "Finish reading your first book" },
    { id: 2, name: "Avid Reader", req: 3, icon: "🥈", desc: "Read 3 books" },
    { id: 3, name: "Master Librarian", req: 5, icon: "🥇", desc: "Read 5 books" },
    { id: 4, name: "Bookworm Ultimate", req: 10, icon: "🏆", desc: "Read 10 books" },
  ];

  return (
    <div style={{ padding: "40px 5%", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "40px", textAlign: "center" }}>
        Your Achievements
      </h1>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "60px", flexWrap: "wrap" }}>
        <div style={{ background: "var(--surface)", padding: "30px", borderRadius: "15px", textAlign: "center", width: "250px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1.2rem", marginBottom: "10px" }}>Total Points</h3>
          <p style={{ fontSize: "3rem", fontWeight: "bold", color: "var(--primary)" }}>{points}</p>
        </div>
        <div style={{ background: "var(--surface)", padding: "30px", borderRadius: "15px", textAlign: "center", width: "250px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1.2rem", marginBottom: "10px" }}>Books Read</h3>
          <p style={{ fontSize: "3rem", fontWeight: "bold", color: "var(--secondary)" }}>{readBooksCount}</p>
        </div>
        <div style={{ background: "var(--surface)", padding: "30px", borderRadius: "15px", textAlign: "center", width: "250px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1.2rem", marginBottom: "10px" }}>Current Level</h3>
          <p style={{ fontSize: "3rem", fontWeight: "bold", color: "#eab308" }}>{level}</p>
        </div>
      </div>

      <h2 style={{ fontSize: "2rem", marginBottom: "30px", borderBottom: "2px solid var(--border)", paddingBottom: "10px" }}>Badges</h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {badges.map(badge => {
          const isUnlocked = readBooksCount >= badge.req;
          return (
            <div key={badge.id} style={{ 
              background: isUnlocked ? "var(--surface)" : "transparent",
              padding: "30px", 
              borderRadius: "15px", 
              textAlign: "center",
              opacity: isUnlocked ? 1 : 0.5,
              boxShadow: isUnlocked ? "0 10px 20px rgba(0,0,0,0.1)" : "none",
              border: isUnlocked ? "2px solid var(--primary)" : "2px dashed var(--border)",
              transition: "all 0.3s ease"
            }}>
              <div style={{ fontSize: "4rem", marginBottom: "15px", filter: isUnlocked ? "none" : "grayscale(100%)" }}>{badge.icon}</div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "10px" }}>{badge.name}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{badge.desc}</p>
              {!isUnlocked && <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "15px" }}>Unlocks at {badge.req} books</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Achievements;
