import Image from "next/image";

export function MartLogo({
  priority = false,
  size = "default",
}: {
  priority?: boolean;
  size?: "default" | "header";
}) {
  const isHeader = size === "header";

  return (
    <span className={`inline-flex items-center ${isHeader ? "gap-3 sm:gap-4" : "gap-3"}`}>
      <Image
        src="/images/mart-logo-mark-transparent.png"
        alt=""
        width={64}
        height={66}
        priority={priority}
        className={`w-auto ${isHeader ? "h-14 sm:h-[76px]" : "h-14 sm:h-16"}`}
      />
      <span className="flex flex-col">
        <span
          className={`font-display leading-none font-bold tracking-[-0.04em] text-[#262a74] ${
            isHeader ? "text-[38px] sm:text-[58px]" : "text-[38px] sm:text-[42px]"
          }`}
        >
          Mart
        </span>
        <span
          className={`mt-1 font-bold tracking-[0.26em] text-[#189edb] uppercase ${
            isHeader ? "text-[8px] sm:text-[10px]" : "text-[8px] sm:text-[9px]"
          }`}
        >
          Online Store
        </span>
      </span>
    </span>
  );
}
