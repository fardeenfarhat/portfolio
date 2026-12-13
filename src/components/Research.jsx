import researchData from '../../research.json';
import { FaCheckCircle, FaHourglassHalf, FaUniversity, FaBookOpen, FaExternalLinkAlt } from "react-icons/fa";

const ME = "Fardeen Farhat";

const StatusBadge = ({ status, note }) => {
  const accepted = status.toLowerCase() === "accepted";
  const Icon = accepted ? FaCheckCircle : FaHourglassHalf;
  const style = accepted
    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
    : "bg-amber-500/10 text-amber-300 border-amber-500/30";
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-inter border ${style}`}>
      <Icon className="text-[0.7rem]" />
      {status}
      {note && <span className="opacity-70">· {note}</span>}
    </span>
  );
};

const Authors = ({ authors }) => (
  <p className="text-sm text-gray-400 font-inter leading-relaxed">
    {authors.map((a, i) => (
      <span key={i}>
        <span className={a === ME ? "text-white font-semibold underline decoration-purple-400/60 underline-offset-4" : ""}>
          {a}
        </span>
        {i < authors.length - 1 && ", "}
      </span>
    ))}
  </p>
);

const PaperCard = ({ paper, index }) => {
  const VenueIcon = paper.venueType === "Journal" ? FaBookOpen : FaUniversity;
  return (
    <article
      className="bg-black/60 border border-neutral-700/50 rounded-xl p-6 shadow-lg backdrop-blur-md text-left hover:border-purple-500/40 transition-colors duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <StatusBadge status={paper.status} note={paper.statusNote} />
        <span className="px-3 py-1 rounded-full bg-neutral-800/60 text-gray-300 text-xs font-medium font-inter border border-neutral-700/50">
          {paper.venueType} paper
        </span>
        {paper.role && (
          <span className="px-3 py-1 rounded-full bg-purple-700/20 text-purple-300 text-xs font-medium font-inter border border-purple-700/30">
            {paper.role}
          </span>
        )}
      </div>

      <h2 className="text-lg lg:text-xl font-semibold font-poppins gradient-text text-shadow leading-snug mb-2">
        {paper.title}
      </h2>

      <a
        href={paper.venueLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-purple-300 font-inter mb-3 hover:text-purple-200 transition-colors"
      >
        <VenueIcon className="shrink-0" />
        <span className="font-semibold">{paper.venue}</span>
        {paper.venueFull && <span className="text-gray-400">({paper.venueFull})</span>}
        {paper.year && <><span className="text-gray-500">•</span><span className="text-gray-400">{paper.year}</span></>}
        <FaExternalLinkAlt className="text-[0.65rem] opacity-60 group-hover:opacity-100" />
      </a>

      <Authors authors={paper.authors} />

      <p className="text-white/90 font-inter text-sm leading-relaxed mt-4">{paper.summary}</p>

      {paper.contribution && (
        <p className="text-sm font-inter leading-relaxed mt-3 pl-3 border-l-2 border-purple-500/50 text-gray-300">
          <span className="text-purple-300 font-semibold">My role: </span>
          {paper.contribution}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3 mt-5">
        {paper.highlights.map((h, i) => (
          <div key={i} className="rounded-lg border border-neutral-700/40 bg-white/[0.03] px-3 py-3 text-center">
            <div className="text-lg lg:text-xl font-semibold font-poppins text-white">{h.value}</div>
            <div className="text-[0.7rem] lg:text-xs text-gray-400 font-inter leading-tight mt-1">{h.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mt-5">
        {paper.tags.map((t, i) => (
          <span key={i} className="px-3 py-1 rounded-full bg-neutral-800/60 text-gray-300 text-xs font-medium font-inter border border-neutral-700/50">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
};

const Research = () => (
  <div className="p-6 flex flex-col gap-6 border-neutral-800 mt-6 my-auto pb-10">
    <h1 className="my-4 mb-4 text-center text-5xl lg:text-6xl font-poppins font-light gradient-text text-shadow">
      Research
    </h1>
    <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
      {researchData.papers.map((paper, i) => (
        <PaperCard key={i} paper={paper} index={i} />
      ))}
    </div>
  </div>
);

export default Research;
