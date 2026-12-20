
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>My CI/CD Pipeline 🚀</h1>

      <p>
        I am learning real-world DevOps
        with GitHub Actions.
      </p>

      <h2>My CI/CD Steps</h2>

      <ul>
        <li>Code Development</li>
        <li>GitHub Push</li>
        <li>Automated Testing</li>
        <li>Production Build</li>
        <li>Automatic Deployment</li>
      </ul>

      <button onClick={() => alert("CI/CD is Working!")}>
        Test CI/CD
      </button>
    </div>
  );
}

export default App;
