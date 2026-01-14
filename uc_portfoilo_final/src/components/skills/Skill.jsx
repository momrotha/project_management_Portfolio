import { useEffect, useState } from "react";
import axios from "axios";
import SkillCard from "./SkillCard";

const Skill = () => {
  const [skillData, setSkillData] = useState({
    frontend: [],
    backend: [],
    tools: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        // Log to check if API URL is correct
        console.log("API URL:", import.meta.env.VITE_API_URL);
        
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/skills`,
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            }
          }
        );
        
        console.log("✅ Data received:", response.data);
        
        setSkillData(response.data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching skills:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="text-gray-500 mt-4">Loading skills...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <p className="text-red-600 text-lg font-semibold mb-2">Failed to load skills</p>
          <p className="text-red-500 text-sm">{error}</p>
          <p className="text-gray-600 text-sm mt-2">
            Check browser console (F12) for details
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="skills">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-semibold">
          My <span className="text-blue-500">Skills</span>
        </h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Technologies and tools I use to build modern, scalable, and
          user-friendly applications.
        </p>
      </div>

      {/* Skill Grid */}
      <div className="grid md:grid-cols-3 gap-10">
        {/* Frontend */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Frontend</h3>
          <div className="space-y-4">
            {skillData.frontend && skillData.frontend.length > 0 ? (
              skillData.frontend.map((skill) => (
                <SkillCard key={skill.id} name={skill.name} level={skill.level} />
              ))
            ) : (
              <p className="text-gray-400">No skills found</p>
            )}
          </div>
        </div>

        {/* Backend */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Backend</h3>
          <div className="space-y-4">
            {skillData.backend && skillData.backend.length > 0 ? (
              skillData.backend.map((skill) => (
                <SkillCard key={skill.id} name={skill.name} level={skill.level} />
              ))
            ) : (
              <p className="text-gray-400">No skills found</p>
            )}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Tools</h3>
          <div className="space-y-4">
            {skillData.tools && skillData.tools.length > 0 ? (
              skillData.tools.map((skill) => (
                <SkillCard key={skill.id} name={skill.name} level={skill.level} />
              ))
            ) : (
              <p className="text-gray-400">No skills found</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skill;