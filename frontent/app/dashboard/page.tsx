"use client";

import { useEffect, useState } from "react";
import { Plus, Calendar, Users, Tag, Sparkles, TrendingUp } from "lucide-react";

interface Competition {
  id: number;
  title: string;
  description: string;
  tags: string[];
  capacity: number;
  regDeadline: string;
  createdAt: string;
  organizerId: number;
}

export default function Dashboard() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    tags: "",
    capacity: "",
    regDeadline: "",
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchCompetitions = async () => {
    try {
      const res = await fetch(`${API_URL}/competitions/current`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      const comps = Array.isArray(data) ? data : data?.competitions ?? [];
      setCompetitions(comps);
    } catch (err: any) {
      setError("Failed to fetch competitions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompetitions();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateCompetition = async () => {
    if (!token) {
      alert("You are not logged in");
      return;
    }

    if (
      !form.title ||
      !form.description ||
      !form.tags ||
      !form.capacity ||
      !form.regDeadline
    ) {
      alert("Please fill in all fields");
      return;
    }

    const payload = {
      title: form.title,
      description: form.description,
      tags: form.tags.split(",").map((t) => t.trim()),
      capacity: Number(form.capacity),
      regDeadline: form.regDeadline,
    };

    try {
      const res = await fetch(`${API_URL}/competitions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create competition");

      alert("Competition created successfully!");
      setModalOpen(false);
      setForm({
        title: "",
        description: "",
        tags: "",
        capacity: "",
        regDeadline: "",
      });
      fetchCompetitions(); // Refresh list
    } catch (err: any) {
      alert("Failed to create competition");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Gradient Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/3 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-400 text-lg">
                Manage and explore competitions
              </p>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="group relative px-6 py-3 bg-white text-black font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center gap-2">
                <Plus size={20} />
                <span>Create Competition</span>
              </div>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-lg">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Active Competitions</p>
                  <p className="text-2xl font-bold">{competitions.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total Capacity</p>
                  <p className="text-2xl font-bold">
                    {Array.isArray(competitions)
                      ? competitions.reduce(
                          (sum, c) => sum + (Number(c.capacity) || 0),
                          0
                        )
                      : 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Sparkles size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">New This Month</p>
                  <p className="text-2xl font-bold">
                    {
                      competitions.filter((c) => {
                        const created = new Date(c.createdAt);
                        const now = new Date();
                        return (
                          created.getMonth() === now.getMonth() &&
                          created.getFullYear() === now.getFullYear()
                        );
                      }).length
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading / Error */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
          </div>
        )}
        {error && <p className="text-red-400 text-center py-10">{error}</p>}

        {/* Competitions Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitions.map((comp) => (
              <div
                key={comp.id}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-white/20"
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10">
                  {/* Title */}
                  <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-gray-100 transition-colors">
                    {comp.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {comp.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {comp.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-gray-300 hover:bg-white/20 transition-colors"
                      >
                        <Tag size={12} />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Info */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Users size={16} />
                      <span>{comp.capacity} spots</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar size={16} />
                      <span>
                        {new Date(comp.regDeadline).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 w-full max-w-2xl relative shadow-2xl">
            {/* Modal Header */}
            <h2 className="text-3xl font-bold text-white mb-6">
              Create Competition
            </h2>

            <div className="space-y-5">
              {/* Title Input */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter competition title"
                  value={form.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 focus:border-white focus:outline-none text-white placeholder-gray-500 transition-all"
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Describe your competition"
                  value={form.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 focus:border-white focus:outline-none text-white placeholder-gray-500 transition-all resize-none"
                />
              </div>

              {/* Tags and Capacity */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Tags
                  </label>
                  <input
                    type="text"
                    name="tags"
                    placeholder="AI, Web3, Design"
                    value={form.tags}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 focus:border-white focus:outline-none text-white placeholder-gray-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    placeholder="100"
                    value={form.capacity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 focus:border-white focus:outline-none text-white placeholder-gray-500 transition-all"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Registration Deadline
                </label>
                <input
                  type="date"
                  name="regDeadline"
                  value={form.regDeadline}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/20 focus:border-white focus:outline-none text-white transition-all"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/10">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateCompetition}
                  className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-all"
                >
                  Create Competition
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
