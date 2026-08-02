export default function Dashboard() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Welcome back 👋
      </h1>

      <p className="text-slate-400 mb-8">
        Your AI Development Operating System is ready.
      </p>

      <div className="grid grid-cols-4 gap-6">

        {[
          "Software Engineer",
          "UI Designer",
          "Data Scientist",
          "Project Manager",
        ].map((agent) => (

          <div
            key={agent}
            className="rounded-2xl bg-slate-800 p-6 hover:bg-slate-700 transition cursor-pointer"
          >
            <h2 className="text-xl font-semibold">
              {agent}
            </h2>

            <p className="text-slate-400 mt-2">
              Open AI Agent
            </p>
          </div>

        ))}

      </div>

    </div>
  );
}

