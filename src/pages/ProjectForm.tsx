import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "@/firebase";
import { SDGS, Project, KPI } from "@/constants";
import { api } from "@/services/api";
import { motion } from "motion/react";
import { ArrowLeft, Save, Plus, Trash2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const ProjectForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    organization: "",
    sdgGoals: [] as number[],
    visibility: "public" as "public" | "private",
    kpis: [] as KPI[],
  });

  const handleGoalToggle = (id: number) => {
    setFormData(prev => ({
      ...prev,
      sdgGoals: prev.sdgGoals.includes(id)
        ? prev.sdgGoals.filter(g => g !== id)
        : [...prev.sdgGoals, id]
    }));
  };

  const addKPI = () => {
    const newKPI: KPI = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      target: 0,
      current: 0,
      unit: "",
    };
    setFormData(prev => ({ ...prev, kpis: [...prev.kpis, newKPI] }));
  };

  const removeKPI = (id: string) => {
    setFormData(prev => ({ ...prev, kpis: prev.kpis.filter(k => k.id !== id) }));
  };

  const updateKPI = (id: string, field: keyof KPI, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      kpis: prev.kpis.map(k => k.id === id ? { ...k, [field]: value } : k)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    if (formData.sdgGoals.length === 0) {
      setError("Please select at least one SDG goal.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const projectData = {
        ...formData,
        ownerId: auth.currentUser.uid,
        ownerName: auth.currentUser.displayName || "Anonymous",
        status: "active" as const,
        supporters: [],
      };

      await api.createProject(projectData);
      navigate("/projects");
    } catch (err: any) {
      console.error("Error creating project:", err);
      setError(err.message || "Failed to create project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      <header className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Project</h1>
          <p className="text-gray-500 text-sm">Define your impact goals and tracking metrics.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md flex items-center gap-3">
            <Info className="w-5 h-5 text-red-400" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Basic Info */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Project Title</label>
              <input
                required
                type="text"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. Clean Water for Rural Communities"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Organization</label>
              <input
                required
                type="text"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. Global Health Initiative"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
              placeholder="Describe the project's mission, target audience, and expected impact..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Visibility</label>
            <select
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.visibility}
              onChange={(e) => setFormData({ ...formData, visibility: e.target.value as "public" | "private" })}
            >
              <option value="public">Public (Visible to everyone)</option>
              <option value="private">Private (Only visible to supporters)</option>
            </select>
          </div>
        </section>

        {/* SDG Goals */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">SDG Goal Mapping</h3>
          <p className="text-sm text-gray-500 mb-4">Select the Sustainable Development Goals this project addresses.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {SDGS.map(sdg => (
              <button
                key={sdg.id}
                type="button"
                onClick={() => handleGoalToggle(sdg.id)}
                className={cn(
                  "p-3 rounded-xl border-2 transition-all flex flex-col items-center text-center gap-2",
                  formData.sdgGoals.includes(sdg.id)
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
                    : "border-gray-100 bg-white hover:border-gray-200"
                )}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                  style={{ backgroundColor: sdg.color }}
                >
                  {sdg.id}
                </div>
                <span className="text-[10px] font-bold leading-tight line-clamp-2">{sdg.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* KPIs */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Key Performance Indicators (KPIs)</h3>
            <button
              type="button"
              onClick={addKPI}
              className="inline-flex items-center px-3 py-1.5 border border-blue-600 text-xs font-medium rounded-lg text-blue-600 hover:bg-blue-50 transition-colors gap-1"
            >
              <Plus className="w-3 h-3" />
              Add KPI
            </button>
          </div>
          <div className="space-y-4">
            {formData.kpis.map((kpi, index) => (
              <div key={kpi.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-4 relative group">
                <button
                  type="button"
                  onClick={() => removeKPI(kpi.id)}
                  className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1 space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">KPI Name</label>
                    <input
                      required
                      type="text"
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      placeholder="e.g. People Reached"
                      value={kpi.name}
                      onChange={(e) => updateKPI(kpi.id, "name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Target Value</label>
                    <input
                      required
                      type="number"
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      placeholder="0"
                      value={kpi.target}
                      onChange={(e) => updateKPI(kpi.id, "target", parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</label>
                    <input
                      required
                      type="text"
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      placeholder="e.g. People, Liters"
                      value={kpi.unit}
                      onChange={(e) => updateKPI(kpi.id, "unit", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            {formData.kpis.length === 0 && (
              <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-xl">
                No KPIs defined. Add at least one to track progress.
              </div>
            )}
          </div>
        </section>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-8 py-2 border border-transparent text-sm font-semibold rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-all gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
