import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { type Character } from "../../hooks/useCharacters";
import CharacterCard from "../CharacterCard";


export default function HoverEffect({
  data,
  onSelect,
}: {
  data: Character[];
  onSelect: (url: string) => void;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
        gap-6 mt-6 w-full max-w-[1400px] mx-auto px-4
      "
    >
      {data.map((character, index) => (
        <div
          key={character.url}
          className="relative group block  rounded-3xl"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
         
        >

          <AnimatePresence>
            {hoveredIndex === index && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-neutral-200/10 dark:bg-slate-800/70 rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.98,
                  transition: { duration: 0.2, ease: "easeIn" },
                }}
              />
            )}
          </AnimatePresence>


          <CharacterCard character={character} index={index}   onClick={() => onSelect(character.url)}/>
        </div>
      ))}
    </div>
  );
}


