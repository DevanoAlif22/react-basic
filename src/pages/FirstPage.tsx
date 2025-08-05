import Welcome from "../components/Welcome";
import Header from "../components/Header";
import Counter from "../components/Counter";
import CounterHook from "../components/CounterHook";
import ProfileCard from "../components/ProfileCard";

// sebenarnya datanya bisa banyak, bisa diambil dari API atau database atau  buat default
type teamMember = {
  id: number;
  name?: string;
  age: number;
  location?: string;
};

const team: teamMember[] = [
  { id: 1, name: "deva", age: 22, location: "New York" },
  { id: 2, name: "fira", age: 21, location: "Gresik" },
  { id: 3, name: "dhany", age: 21 },
  { id: 4, age: 21 }, // anonymous
];

function App() {
  return (
    <div>
      <Header />
      <Welcome />
      <p>This is my first React app!</p>
      <p>Profile Card</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <ProfileCard id={1} name="deva" age={22} location="New York" />
        <ProfileCard id={2} name="fira" age={21} location="Gresik" />
        <ProfileCard id={3} name="dhany" age={21} />
        <ProfileCard id={4} age={21} />
      </div>

      <h2>Team Members</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {team.map((member) => (
          <ProfileCard
            key={member.id}
            name={member.name}
            age={member.age}
            location={member.location}
          />
        ))}
      </div>

      <h2>Counter</h2>
      <Counter />
      <h2>Counter Menggunakan Custom Hook</h2>
      <CounterHook />
    </div>
  );
}

export default App;
