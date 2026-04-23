export function TopBar() {
  const formattedDate = new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "full"
  }).format(new Date());

  return (
    <header
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}
    >
      <div
        className="container"
        style={{
          minHeight: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <strong>إدارة الموقع</strong>
        <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>{formattedDate}</span>
      </div>
    </header>
  );
}
