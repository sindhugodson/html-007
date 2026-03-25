import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { auth } from "@/firebase";
import { Project, SDGS, ProgressUpdate, KPI } from "@/constants";
import { api } from "@/services/api";
import { motion } from "motion/react";
import { ArrowLeft, Users, Target, Calendar, CheckCircle, Clock, Share2, Plus, MessageSquare, TrendingUp, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [updates, setUpdates] = useState<ProgressUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSupporting, setIsSupporting] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [newUpdate, setNewUpdate] = useState({ kpiId: "", value: 0, comment: "" });

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const projectData = await api.getProject(id);
        setProject(projectData);
        setIsSupporting(projectData.supporters?.includes(auth.currentUser?.uid || ""));

        // Fetch updates
        const updatesData = await api.getUpdates(id);
        setUpdates(updatesData);
      } catch (err) {
        console.error("Error fetching project details:", err);
        navigate("/projects");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleSupport = async () => {
    if (!auth.currentUser || !project || !id) return;
    try {
      let updatedSupporters = [...(project.supporters || [])];
      if (isSupporting) {
        updatedSupporters = updatedSupporters.filter(uid => uid !== auth.currentUser?.uid);
        setIsSupporting(false);
      } else {
        updatedSupporters.push(auth.currentUser.uid);
        setIsSupporting(true);
      }
      await api.updateProject(id, { supporters: updatedSupporters });
      setProject({ ...project, supporters: updatedSupporters });
    } catch (err) {
      console.error("Error updating support status:", err);
    }
  };

  const handleAddUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !project || !id) return;

    try {
      const updateData: Partial<ProgressUpdate> = {
        kpiId: newUpdate.kpiId,
        value: newUpdate.value,
        comment: newUpdate.comment,
        updatedBy: auth.currentUser.uid,
        updatedByName: auth.currentUser.displayName || "Anonymous",
      };

      const updateResult = await api.createUpdate(id, updateData);

      // Update project KPI current value
      const updatedKPIs = project.kpis.map(k =>
        k.id === newUpdate.kpiId ? { ...k, current: newUpdate.value } : k
      );

      await api.updateProject(id, { kpis: updatedKPIs });

      setProject({ ...project, kpis: updatedKPIs });
      setUpdates([updateResult, ...updates]);
      setShowUpdateForm(false);
      setNewUpdate({ kpiId: "", value: 0, comment: "" });
    } catch (err) {
      console.error("Error adding progress update:", err);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-4 flex-grow">
          <button
            onClick={() => navigate("/projects")}
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
            <span className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
              project.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
            )}>
              {project.status}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-gray-700">{project.organization}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>Created {format(new Date(project.createdAt), "MMM d, yyyy")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-gray-400" />
              <span>{project.supporters?.length || 0} Supporters</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSupport}
            className={cn(
              "inline-flex items-center px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all gap-2",
              isSupporting
                ? "bg-blue-50 text-blue-600 border border-blue-200"
                : "bg-blue-600 text-white hover:bg-blue-700"
            )}
          >
            <Users className="w-4 h-4" />
            {isSupporting ? "Supporting" : "Support Project"}
          </button>
          <button className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-gray-600">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">About the Project</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{project.description}</p>
          </section>

          {/* SDG Goals */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">SDG Goal Mapping</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.sdgGoals.map(goalId => {
                const sdg = SDGS.find(s => s.id === goalId);
                return (
                  <div key={goalId} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white transition-colors">
                    <div
                      className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md", `sdg-${goalId}`)}
                    >
                      {goalId}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">{sdg?.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-0.5">Goal {goalId}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Progress Timeline */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Progress Timeline</h3>
              {project.ownerId === auth.currentUser?.uid && (
                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="inline-flex items-center px-3 py-1.5 border border-blue-600 text-xs font-medium rounded-lg text-blue-600 hover:bg-blue-50 transition-colors gap-1"
                >
                  <Plus className="w-3 h-3" />
                  Add Update
                </button>
              )}
            </div>

            {showUpdateForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                onSubmit={handleAddUpdate}
                className="mb-8 p-6 bg-blue-50 rounded-2xl border border-blue-100 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Select KPI</label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      value={newUpdate.kpiId}
                      onChange={(e) => setNewUpdate({ ...newUpdate, kpiId: e.target.value })}
                    >
                      <option value="">Choose a KPI...</option>
                      {project.kpis.map(k => (
                        <option key={k.id} value={k.id}>{k.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">New Value</label>
                    <input
                      required
                      type="number"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      value={newUpdate.value}
                      onChange={(e) => setNewUpdate({ ...newUpdate, value: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-500 uppercase">Comment</label>
                  <textarea
                    required
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
                    placeholder="What was achieved in this update?"
                    value={newUpdate.comment}
                    onChange={(e) => setNewUpdate({ ...newUpdate, comment: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowUpdateForm(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 shadow-sm"
                  >
                    Post Update
                  </button>
                </div>
              </motion.form>
            )}

            <div className="space-y-6">
              {updates.map((update, index) => (
                <div key={update.id} className="relative pl-8 pb-6 border-l-2 border-gray-100 last:border-0 last:pb-0">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm"></div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900">{update.updatedByName}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">{format(new Date(update.timestamp), "MMM d, HH:mm")}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                        <TrendingUp className="w-3 h-3" />
                        {project.kpis.find(k => k.id === update.kpiId)?.name}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{update.comment}</p>
                    <div className="text-lg font-bold text-gray-900">
                      {update.value} <span className="text-xs font-medium text-gray-400 uppercase">{project.kpis.find(k => k.id === update.kpiId)?.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
              {updates.length === 0 && (
                <div className="text-center py-12 text-gray-400 text-sm">
                  No progress updates yet.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* KPI Tracking */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">KPI Tracking</h3>
            <div className="space-y-6">
              {project.kpis.map(kpi => {
                const progress = Math.min(Math.round((kpi.current / kpi.target) * 100), 100);
                return (
                  <div key={kpi.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{kpi.name}</span>
                      <span className="font-bold text-blue-600">{progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-blue-600 rounded-full"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      <span>Current: {kpi.current} {kpi.unit}</span>
                      <span>Target: {kpi.target} {kpi.unit}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Project Owner */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Project Lead</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg overflow-hidden">
                {project.ownerId.startsWith('user-') ? (
                  <img src={`https://i.pravatar.cc/150?u=${project.ownerId}`} alt={project.ownerName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  project.ownerName.charAt(0)
                )}
              </div>
              <div>
                <p className="font-bold text-gray-900">{project.ownerName}</p>
                <p className="text-xs text-gray-500">{project.organization}</p>
              </div>
            </div>
            <button className="w-full mt-6 inline-flex items-center justify-center px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors gap-2">
              <MessageSquare className="w-4 h-4" />
              Contact Lead
            </button>
          </section>

          {/* Supporters */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Supporters ({project.supporters?.length || 0})</h3>
            <div className="flex flex-wrap gap-2">
              {project.supporters?.slice(0, 10).map((uid) => (
                <div key={uid} className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-400 overflow-hidden shadow-sm" title={uid}>
                  {uid.startsWith('user-') ? (
                    <img src={`https://i.pravatar.cc/150?u=${uid}`} alt="Supporter" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
              ))}
              {project.supporters && project.supporters.length > 10 && (
                <div className="w-10 h-10 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400 shadow-sm">
                  +{project.supporters.length - 10}
                </div>
              )}
              {(!project.supporters || project.supporters.length === 0) && (
                <p className="text-xs text-gray-400 italic">No supporters yet. Be the first!</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
