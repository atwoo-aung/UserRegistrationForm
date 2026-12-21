import { useState } from "react";

const jobs = {
  Accounting: ["Accountant", "Auditor", "Tax Analyst"],
  IT: ["Developer", "IT Support", "Systems Analyst"],
  Marketing: ["Copywriter", "Market Analyst"],
  HR: ["Recruiter", "HR Officer"]
};

const hobbies = { Music: "music", Movies: "movie", "Plastic Model": "plastic model" };

export default function UserRegistration() {
  const [department, setDepartment] = useState("Accounting");
  const [result, setResult] = useState(null);

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult({
      Username: data.get("username"),
      Firstname: data.get("firstname"),
      Lastname: data.get("lastname"),
      Hobbies: data.getAll("hobbies").join(",") || "None",
      Gender: data.get("gender"),
      Job: data.get("job"),
      Department: data.get("department")
    });
  }

  function reset() {
    setDepartment("Accounting");
    setResult(null);
  }

  return (
    <main>
      <h1>User Registration</h1>
      <form onSubmit={submit} onReset={reset}>
        <div className="fields">
          <label>Username<input name="username" placeholder="johndoe" required /></label>
          <label>Firstname<input name="firstname" placeholder="John" required /></label>
          <label>Lastname<input name="lastname" placeholder="Doe" required /></label>
          <div role="group" aria-labelledby="gender">
            <span id="gender">Gender</span>
            <div className="options">
              {["Male", "Female", "Others"].map(label => (
                <label key={label}>
                  <input type="radio" name="gender" value={label.toLowerCase()}
                    defaultChecked={label === "Male"} /> {label}
                </label>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="hobbies">
            <span id="hobbies">Hobbies</span>
            <div className="options">
              {Object.entries(hobbies).map(([label, value]) => (
                <label key={value}>
                  <input type="checkbox" name="hobbies" value={value} /> {label}
                </label>
              ))}
            </div>
          </div>
          <label>Department
            <select name="department" value={department}
              onChange={event => setDepartment(event.target.value)}>
              {Object.keys(jobs).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>Job Position
            <select name="job" key={department}>
              {jobs[department].map(job => (
                <option key={job} value={job.toLowerCase()}>{job}</option>
              ))}
            </select>
          </label>
        </div>
        <footer>
          <button type="reset">Reset</button>
          <button type="submit">Submit</button>
        </footer>
      </form>
      <div aria-live="polite">
        {result && (
          <dl>
            {Object.entries(result).map(([field, value]) => (
              <div key={field}><dt>{field}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </main>
  );
}
