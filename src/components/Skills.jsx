const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-10">What I Do</h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold">Customer Support</h3>
            <p className="text-sm text-gray-500">
              Handling queries via chat/email efficiently
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold">Problem Solving</h3>
            <p className="text-sm text-gray-500">
              Resolving issues with structured thinking
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold">Tools</h3>
            <p className="text-sm text-gray-500">
              Zendesk, Jira, Slack, Intercom
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;