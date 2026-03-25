import React, { useEffect, useState } from "react";
import { auth } from "@/firebase";
import { UserProfile, Project } from "@/constants";
import { api } from "@/services/api";
import { motion } from "motion/react";
import { User, Mail, Building2, Calendar, Edit2, Save, X, FolderKanban, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Link } from "react-router-dom";

const Profile = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userProjects, setUserProjects] = useState<Project[]>([]);
  const [supportedProjects, setSupportedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ displayName: "", organization: "", bio: "" });

  useEffect(() => {
    const fetchData = async () => {
      if (!auth.currentUser) return;
      try {
        const profileData = await api.getUser(auth.currentUser.uid);
        setProfile(profileData);
        setEditData({
          displayName: profileData.displayName,
          organization: profileData.organization || "",
          bio: profileData.bio || "",
        });

        // Fetch user's projects
        const ownProjects = await api.getProjects({ ownerId: auth.currentUser.uid });
        setUserProjects(ownProjects);

        // Fetch supported projects
        const suppProjects = await api.getProjects({ supporterId: auth.currentUser.uid });
        setSupportedProjects(suppProjects);
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSave = async () => {
    if (!auth.currentUser) return;
    try {
      const updatedProfile = await api.updateUser(auth.currentUser.uid, editData);
      setProfile(updatedProfile);
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-blue-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-blue-100">
            {profile.displayName.charAt(0)}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{profile.displayName}</h1>
            <p className="text-gray-500 flex items-center gap-2 mt-1">
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                {profile.role}
              </span>
              <span className="text-xs">•</span>
              <span className="text-sm">{profile.email}</span>
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={cn(
            "inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all gap-2",
            isEditing ? "bg-gray-100 text-gray-600" : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
          )}
        >
          {isEditing ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Details */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    value={editData.displayName}
                    onChange={(e) => setEditData({ ...editData, displayName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Organization</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    value={editData.organization}
                    onChange={(e) => setEditData({ ...editData, organization: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Bio</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  />
                </div>
                <button
                  onClick={handleSave}
                  className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Building2 className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{profile.organization || "No organization set"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">Joined {format(new Date(profile.createdAt), "MMMM yyyy")}</span>
                </div>
                {profile.bio && (
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 leading-relaxed italic">"{profile.bio}"</p>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Activity & Projects */}
        <div className="lg:col-span-2 space-y-8">
          {/* User's Projects */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <FolderKanban className="w-5 h-5 text-blue-600" />
                My Projects
              </h3>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{userProjects.length} Total</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userProjects.map(project => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                >
                  <h4 className="font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">{project.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
                      project.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    )}>
                      {project.status}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{project.kpis.length} KPIs</span>
                  </div>
                </Link>
              ))}
              {userProjects.length === 0 && (
                <div className="col-span-full py-8 text-center text-gray-400 text-sm border-2 border-dashed border-gray-100 rounded-xl">
                  You haven't created any projects yet.
                </div>
              )}
            </div>
          </section>

          {/* Supported Projects */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                Projects I Support
              </h3>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{supportedProjects.length} Total</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {supportedProjects.map(project => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all group"
                >
                  <h4 className="font-bold text-gray-900 truncate group-hover:text-purple-600 transition-colors">{project.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{project.organization}</p>
                </Link>
              ))}
              {supportedProjects.length === 0 && (
                <div className="col-span-full py-8 text-center text-gray-400 text-sm border-2 border-dashed border-gray-100 rounded-xl">
                  You aren't supporting any projects yet.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
