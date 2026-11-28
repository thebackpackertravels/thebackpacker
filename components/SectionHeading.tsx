interface Props {
  script: string;
  title: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionHeading({
  script,
  title,
  align = "center",
  light = false,
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p
        className={`font-script text-3xl sm:text-4xl ${
          light ? "text-gold-400" : "text-forest-600"
        }`}
      >
        {script}
      </p>
      <h2
        className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${
          light ? "!text-white" : ""
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
