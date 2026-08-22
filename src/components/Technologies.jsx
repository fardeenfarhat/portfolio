import { RiReactjsLine } from "react-icons/ri";
import { SiMongodb, SiTailwindcss, SiJavascript, SiPython, SiMysql, SiFastapi, SiPandas, SiScikitlearn, SiPytorch, SiLangchain, SiN8N } from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";
import { FaNodeJs, FaDocker, FaAws, FaGitAlt } from "react-icons/fa";

const SiLangGraph = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>LangGraph</title>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.099 6H17.9C21.264 6 24 8.692 24 12s-2.736 6-6.099 6H6.1C2.736 18 0 15.308 0 12s2.736-6 6.099-6zm5.419 9.3c.148.154.367.146.561.106l.002.001c.09-.072-.038-.163-.16-.25-.074-.052-.145-.102-.166-.147.068-.08-.133-.265-.289-.408a1.52 1.52 0 01-.15-.148c-.11-.119-.155-.268-.2-.418-.03-.1-.06-.2-.11-.292-.304-.694-.653-1.383-1.143-1.97-.315-.39-.674-.74-1.033-1.09a19.384 19.384 0 01-.683-.688c-.226-.229-.362-.511-.499-.794-.114-.236-.228-.473-.396-.68-.507-.735-2.107-.936-2.342.104 0 .032-.01.052-.039.073-.13.094-.245.2-.342.327-.238.326-.274.877.022 1.17l.001-.019c.01-.147.02-.286.139-.391.228.193.576.262.841.117.32.45.422.995.525 1.54.085.456.17.912.382 1.316l.014.022c.124.203.25.41.41.587.059.089.178.184.297.279.157.125.314.25.329.359v.143c-.001.285-.002.58.184.813.103.205-.15.41-.352.385-.112.015-.233-.014-.354-.042-.165-.04-.329-.078-.462-.003-.038.04-.091.04-.145.042-.064.002-.129.004-.167.07-.008.019-.026.04-.045.063-.042.05-.087.105-.033.146l.015-.01c.082-.062.16-.12.27-.084-.014.08.039.102.092.123l.027.012a.344.344 0 01-.008.056c-.009.045-.017.088.018.127a.598.598 0 00.046-.054c.037-.046.073-.092.139-.11.144.19.289.111.471.013.206-.111.459-.248.81-.055-.135-.006-.255.01-.345.12-.023.024-.042.052-.002.084.207-.132.294-.085.375-.04.06.032.115.063.212.024l.07-.036c.155-.083.314-.166.499-.137-.139.039-.188.125-.242.218-.026.047-.054.095-.094.14-.021.021-.03.046-.007.08.29-.023.4-.095.548-.192.07-.046.15-.099.261-.154.124-.075.248-.027.368.02.13.05.255.098.371-.014.037-.033.083-.034.129-.034.016 0 .033 0 .05-.002-.037-.19-.24-.188-.448-.186-.24.003-.483.006-.475-.289.222-.149.224-.407.226-.651 0-.06 0-.117.005-.173.163.09.336.16.508.229.162.065.323.13.474.21.158.25.404.58.732.558.008-.026.016-.047.026-.073.019.004.039.008.059.014.086.02.178.044.223-.056zm6.429-2.829c.19.186.447.29.716.29.269 0 .526-.104.716-.29a.98.98 0 00.297-.7.98.98 0 00-.297-.7 1.024 1.024 0 00-1.08-.224l-.58-.831-.405.272.583.835a.978.978 0 00.05 1.348zm-1.817-2.69a1.03 1.03 0 001.056-.095.991.991 0 00.363-.507.97.97 0 00-.016-.62.994.994 0 00-.39-.488 1.028 1.028 0 00-1.298.14.987.987 0 00-.263.856.98.98 0 00.187.42c.095.125.218.225.36.294zm0 5.752a1.032 1.032 0 001.056-.095.991.991 0 00.363-.507.97.97 0 00-.016-.62.994.994 0 00-.39-.488 1.027 1.027 0 00-1.298.14.986.986 0 00-.263.856.98.98 0 00.187.42c.095.125.218.225.36.294zm.93-3.516v-.492h-1.55a.977.977 0 00-.217-.404l.584-.847-.425-.276-.583.847a1.023 1.023 0 00-1.047.23.973.973 0 00-.296.696c0 .261.107.512.296.696a1.023 1.023 0 001.047.23l.583.847.42-.276-.579-.847a.977.977 0 00.217-.404h1.55z"
    />
  </svg>
);

const SiChroma = ({ className }) => (
  <svg
    viewBox="17.36 -11.81 221.29 141.62"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>ChromaDB</title>
    <g transform="matrix(0.86440678,0,0,0.86440678,17.355932,-11.812063)">
      <ellipse fill="#ffde2d" cx="170.66679" cy="81.919838" rx="85.333206" ry="81.919838" />
      <ellipse fill="#327eff" cx="85.333206" cy="81.919838" rx="85.333206" ry="81.919838" />
      <path d="m 170.66679,81.919964 c 0,45.243426 -38.20536,81.919196 -85.333713,81.919196 V 81.919964 Z M 85.333205,81.919836 C 85.333205,36.676791 123.53819,8.9599821e-5 170.66679,8.9599821e-5 V 81.919836 Z" fill="#ff6446" />
    </g>
  </svg>
);

const Technologies = () => {
  const techStack = [
    // Core AI & LLM Frameworks
    { icon: SiPython, name: "Python", color: "text-python", delay: "0.1s" },
    { icon: SiPytorch, name: "PyTorch", color: "text-pytorch", delay: "0.2s" },
    { icon: SiLangchain, name: "LangChain", color: "text-langchain", delay: "0.3s" },
    { icon: SiLangGraph, name: "LangGraph", color: "text-langgraph", delay: "0.4s" },
    { icon: SiFastapi, name: "FastAPI", color: "text-fastapi", delay: "0.5s" },
    // AI Data, DBs & Workflow
    { icon: SiN8N, name: "n8n", color: "text-n8n", delay: "0.6s" },
    { icon: SiChroma, name: "ChromaDB", color: "text-chromadb", delay: "0.7s" },
    { icon: SiScikitlearn, name: "Scikit-learn", color: "text-scikitlearn", delay: "0.8s" },
    { icon: SiPandas, name: "Pandas", color: "text-pandas", delay: "0.9s" },
    { icon: SiMongodb, name: "MongoDB", color: "text-mongodb", delay: "1.0s" },
    // Systems & Web
    { icon: TbBrandCpp, name: "C++", color: "text-cpp", delay: "1.1s" },
    { icon: SiJavascript, name: "JavaScript", color: "text-javascript", delay: "1.2s" },
    { icon: FaNodeJs, name: "NodeJS", color: "text-nodejs", delay: "1.3s" },
    { icon: SiMysql, name: "MySQL", color: "text-mysql", delay: "1.4s" },
    { icon: RiReactjsLine, name: "React", color: "text-react", delay: "1.5s" },
    // Tools & DevOps
    { icon: SiTailwindcss, name: "TailwindCSS", color: "text-tailwind", delay: "1.6s" },
    { icon: FaDocker, name: "Docker", color: "text-docker", delay: "1.7s" },
    { icon: FaAws, name: "AWS", color: "text-aws", delay: "1.8s" },
    { icon: FaGitAlt, name: "Git", color: "text-git", delay: "1.9s" },
  ];

  return (
    <div className="p-6 flex flex-col gap-6 border-neutral-800 mt-6 my-auto pb-10">
      <h1 className="my-4 mb-4 text-center text-5xl lg:text-6xl font-poppins font-light gradient-text text-shadow">
        Technologies
      </h1>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 items-center justify-center max-w-4xl mx-auto">
        {techStack.map((tech, index) => (
          <div
            key={index}
            className="rounded-xl p-4 border border-neutral-700/30 bg-black/10 backdrop-blur-sm hover-lift group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex flex-col items-center gap-2">
              <tech.icon
                className={`text-5xl lg:text-6xl ${tech.color} group-hover:scale-110 transition-transform duration-300`}
              />
              <h2 className="text-center text-sm font-inter font-medium text-white group-hover:text-purple-300 transition-colors duration-300">
                {tech.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
