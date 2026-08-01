import SearchIcon from "../../../assets/icons/search.svg";

export default function ChallengeFilter({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="mb-6 font-body">
      <div className="relative">
        <input
          type="text"
          placeholder="Buscar retos por zona o tipo"
          className="
            w-full pl-16 pr-4 py-3 rounded-xl border
            bg-white text-neutral-800 placeholder-neutral-400
            border-neutral-200
            focus:ring-2 focus:ring-primary-300 focus:border-primary-500
            transition text-body
          "
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <img
          src={SearchIcon}
          alt="Buscar"
          className="
            w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2
            opacity-70
          "
        />
      </div>
    </div>
  );
}
