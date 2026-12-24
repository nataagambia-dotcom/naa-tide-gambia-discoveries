import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { accent, ImmersiveShell } from "@/components/experience/immersive";
import { findExperiences, immersiveTotals } from "@/lib/cultural-immersive";
import { expSlug } from "@/lib/experience";

const description = "Discover our growing collection of Gambian cultural experiences.";
export const Route = createFileRoute("/experience/directory")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { q?: string } => { const q = search["q"]; return typeof q === "string" && q ? { q } : {}; },
  head: () => ({ meta: [
    { title: "Cultural Experience Directory | NaTAA Gambia" }, { name: "description", content: description },
    { property: "og:title", content: "Cultural Experience Directory — NaTAA Gambia" }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ExperienceDirectory,
});

function ExperienceDirectory() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate();
  const found = findExperiences({ q });
  return <ImmersiveShell className="cie-directory">
    <Link to="/experience/cultural-immersive" search={{}} className="cie-back"><ArrowLeft aria-hidden="true" />All collections</Link>
    <h1>Cultural Experience Directory</h1>
    <p>{description}</p>
    <input type="search" className="cie-dir-search" value={q} placeholder="Search experience name or NaTAA ID" aria-label="Search directory"
      onChange={event => void navigate({ to: "/experience/directory", search: event.target.value ? { q: event.target.value } : {}, replace: true, resetScroll: false })} />
    <p className="cie-dir-count" role="status">{found.length} experiences shown · {immersiveTotals.experiences} available records</p>
    <div className="cie-register" role="table" aria-label="Cultural experiences">
      <div className="cie-register-head" role="row"><span role="columnheader">No.</span><span role="columnheader">Experience Name</span><span role="columnheader">NaTAA ID</span></div>
      {found.map(exp => <Link key={exp.id} role="row" to="/experience/$id" params={{ id: expSlug(exp.id) }} className="cie-register-row" style={accent(exp.collection)}>
        <span role="cell">{Number(exp.number)}</span><strong role="cell">{exp.title}</strong><small role="cell">{exp.id}</small>
      </Link>)}
      {found.length === 0 && <p className="cie-empty">No matching experiences.</p>}
    </div>
  </ImmersiveShell>;
}