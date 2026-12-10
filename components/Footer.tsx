import { DynamicComponentRenderer } from "@/components/DynamicComponentRenderer";
import { getFooter } from "@/lib/content";

export const Footer = async () => {
  const footer = await getFooter();
  const components = footer?.components;
  if (!components?.length) {
    return null;
  }

  return (
    <footer className="dark mt-24 bg-[#0e1116] text-zinc-100">
      <div className="container mx-auto py-20">
        <DynamicComponentRenderer
          components={components}
          className="space-y-6"
        />
      </div>
    </footer>
  );
};
