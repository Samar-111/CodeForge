"use client";

import React, { useState } from "react";
import { Search, Filter, Code2, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ProjectTable from "./project-table";
import EmptyState from "./empty-state";
import type { Project } from "../types";

interface ProjectListContainerProps {
  projects: Project[];
  onUpdateProject?: (
    id: string,
    data: { title: string; description: string }
  ) => Promise<void>;
  onDeleteProject?: (id: string) => Promise<void>;
  onDuplicateProject?: (id: string) => Promise<any>;
}

const TEMPLATE_FILTERS = [
  { label: "All Playgrounds", value: "ALL" },
  { label: "React", value: "REACT" },
  { label: "Next.js", value: "NEXTJS" },
  { label: "Express", value: "EXPRESS" },
  { label: "Vue", value: "VUE" },
  { label: "Hono", value: "HONO" },
  { label: "Angular", value: "ANGULAR" },
];

export default function ProjectListContainer({
  projects,
  onUpdateProject,
  onDeleteProject,
  onDuplicateProject,
}: ProjectListContainerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("ALL");

  if (!projects || projects.length === 0) {
    return <EmptyState />;
  }

  // Filter projects based on search query and template
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.description &&
        project.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTemplate =
      selectedTemplate === "ALL" || project.template === selectedTemplate;

    return matchesSearch && matchesTemplate;
  });

  return (
    <div className="w-full space-y-6">
      {/* Search and Filters Control Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl backdrop-blur-md shadow-lg transition-all duration-300">
        <div className="relative flex-1 max-w-md group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500 group-focus-within:text-zinc-200 transition-colors duration-200" />
          <Input
            type="text"
            placeholder="Search playgrounds by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 pr-4 bg-zinc-950/50 border-zinc-800/80 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-red-500/50 focus-visible:border-red-500/50 rounded-xl h-11 transition-all duration-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {TEMPLATE_FILTERS.map((filter) => {
            const isActive = selectedTemplate === filter.value;
            return (
              <Button
                key={filter.value}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTemplate(filter.value)}
                className={`h-9 px-4 rounded-xl text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-red-500 hover:bg-red-600 text-white border-transparent shadow-md shadow-red-500/10 scale-102"
                    : "bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30"
                }`}
              >
                {filter.value !== "ALL" && (
                  <Code2 className="mr-1.5 h-3.5 w-3.5 opacity-70" />
                )}
                {filter.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Projects Display */}
      <div className="w-full">
        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-zinc-900/10 border border-dashed border-zinc-800/60 rounded-2xl text-center">
            <Filter className="h-10 w-10 text-zinc-600 mb-3 animate-pulse" />
            <h3 className="text-lg font-semibold text-zinc-300">No playgrounds found</h3>
            <p className="text-sm text-zinc-500 max-w-sm mt-1">
              No projects match your search term "{searchQuery}" or selected filter. Try adjusting your search query.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedTemplate("ALL");
              }}
              className="mt-4 border-zinc-850 hover:bg-zinc-900 text-xs rounded-xl"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <ProjectTable
            projects={filteredProjects}
            onDeleteProject={onDeleteProject}
            onUpdateProject={onUpdateProject}
            onDuplicateProject={onDuplicateProject}
          />
        )}
      </div>
    </div>
  );
}
