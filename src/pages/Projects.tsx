import React, { useEffect, useState } from "react";
import { Project, SDGS } from "@/constants";
import { api } from "@/services/api";
import { motion } from "motion/react";
import { Search, Filter, Plus, Users, Target, FolderKanban, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const projectsData = await api.getProjects();
        setProjects(projectsData);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSDG = selectedSDG === null || project.sdgGoals.includes(selectedSDG);
    return matchesSearch && matchesSDG;
  });

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">SDG Projects</h1>
          <p className="text-lg text-gray-500 mt-3 leading-relaxed">
            Explore a global network of initiatives working towards the 2030 Agenda. Join projects, track progress, and contribute to a sustainable future.
          </p>
        </div>
        <Link
          to="/projects/new"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-bold rounded-xl shadow-lg text-white bg-blue-600 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 gap-2"
        >
          <Plus className="w-5 h-5" />
          New Project
        </Link>
      </header>

      {/* Filters & Search */}
      <div className="space-y-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          <input
            type="text"
            placeholder="Search projects, organizations, or goals..."
            className="w-full pl-12 pr-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Filter by Goal</h3>
          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
            <button
              onClick={() => setSelectedSDG(null)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all shadow-sm",
                selectedSDG === null ? "bg-gray-900 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              )}
            >
              All Goals
            </button>
            {SDGS.map(sdg => (
              <button
                key={sdg.id}
                onClick={() => setSelectedSDG(sdg.id)}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-3 shadow-sm",
                  selectedSDG === sdg.id ? "ring-2 ring-offset-2 ring-blue-500 bg-white text-gray-900" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                )}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sdg.color }}></div>
                SDG {sdg.id}: {sdg.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="project-card flex flex-col"
          >
            <div className="p-6 flex-grow">
              <div className="flex items-center justify-between mb-4">
                <span className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
                  project.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                )}>
                  {project.status}
                </span>
                <div className="flex -space-x-2">
                  {project.sdgGoals.slice(0, 3).map(goalId => {
                    const sdg = SDGS.find(s => s.id === goalId);
                    return (
                      <div
                        key={goalId}
                        className={cn("w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm", `sdg-${goalId}`)}
                        title={sdg?.name}
                      >
                        {goalId}
                      </div>
                    );
                  })}
                  {project.sdgGoals.length > 3 && (
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500 shadow-sm">
                      +{project.sdgGoals.length - 3}
                    </div>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{project.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-3 mb-4 leading-relaxed">{project.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                  <Target className="w-3 h-3" />
                </div>
                <span className="truncate font-medium">{project.organization}</span>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-500" />
                  {project.supporters?.length || 0}
                </div>
                <div className="flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-orange-500" />
                  {project.kpis?.length || 0} KPIs
                </div>
              </div>
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <FolderKanban className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No projects found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default Projects;
