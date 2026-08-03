import Login from "./@login/page";

export default function ComplexDashboardLayout(props: {
  children: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
  login: React.ReactNode;
}) {
  const isLoggedIn = true;

  return isLoggedIn ? (
    <div>
      <div>{props.children}</div>
      <div style={{ display: "flex" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>{props.users}</div>
          <div>{props.revenue}</div>
        </div>
        <div style={{ display: "flex", flex: 1 }}>{props.notifications}</div>
      </div>
    </div>
  ) : (
    props.login
  );
}
