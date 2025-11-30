import { AuthProvider, useAuth } from "./AuthContext";
import Entrance from "./Entrance";
import Tablet from "./Tablet";
import Tunnel from "./Tunnel";

const Flow = () => {
  const { location } = useAuth();

  if (location === "GATE") return <Entrance />;
  if (location === "TABLET") return <Tablet />;
  if (location === "TUNNEL") return <Tunnel />;
  return <h2>Unknown location</h2>;
};

const App = () => {
  return (
    <AuthProvider>
      <Flow />
    </AuthProvider>
  );
};

export default App;
