import { SidebarHeader } from "@/components/ui/sidebar";
import { cn } from "@/utils";
import { Link } from "react-router";

interface AppSidebarHeaderProps {
  showContent: boolean;
}

export default function AppSidebarHeader({
  showContent,
}: AppSidebarHeaderProps) {
  return (
    <SidebarHeader className="px-5 pt-5 pb-8">
      <Link
        to="/"
        className={cn(
          "flex items-center",
          !showContent ? "justify-center" : "justify-start",
        )}
      >
        {showContent ? (
          <>
            <img
              className="h-11 w-auto dark:hidden"
              src="/images/logo/staynest-logo.png"
              alt="StayNest"
            />
            <img
              className="hidden h-11 w-auto dark:block"
              src="/images/logo/staynest-logo-dark.png"
              alt="StayNest"
            />
          </>
        ) : (
          <img
            src="/images/logo/staynest-icon.png"
            alt="StayNest"
            className="h-9 w-auto"
          />
        )}
      </Link>
    </SidebarHeader>
  );
}
