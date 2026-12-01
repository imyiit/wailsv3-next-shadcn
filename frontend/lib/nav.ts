import {
  Activity,
  ClipboardList,
  Cpu,
  FileText,
  HardDrive,
  Headphones,
  LayoutDashboard,
  Network,
  Power,
  Repeat,
  Shield,
  SquarePlay,
  Thermometer,
  type LucideIcon,
} from "lucide-react";

/** Modul henuz Go tarafina baglanmadiysa "soon". */
export type ModuleStatus = "ready" | "soon";

export type NavItem = {
  title: string;
  /** Panodaki kartlarda gorunen tek cumlelik aciklama. */
  description: string;
  href: string;
  icon: LucideIcon;
  status: ModuleStatus;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/**
 * Sidebar ve ana panel ayni listeden besleniyor; yeni bir modul
 * eklemek icin sadece buraya bir kayit girmek yeterli.
 */
export const navGroups: NavGroup[] = [
  {
    label: "Panel",
    items: [
      {
        title: "Genel Bakış",
        description: "Bilgisayarın özeti ve tüm modüllere hızlı erişim.",
        href: "/",
        icon: LayoutDashboard,
        status: "ready",
      },
    ],
  },
  {
    label: "Sistem",
    items: [
      {
        title: "Sistem Bilgisi",
        description: "İşletim sistemi, işlemci, bellek ve anakart detayları.",
        href: "/system",
        icon: Cpu,
        status: "ready",
      },
    ],
  },
];

/** Panodaki "Hizli Erisim" satirinda one cikarilan modul yollari. */
const featuredHrefs = ["/system", "/downloader", "/converter", "/clipboard"];

export const featuredItems: NavItem[] = featuredHrefs.flatMap((href) =>
  navGroups.flatMap((g) => g.items).filter((i) => i.href === href),
);

/** Panel grubu haric tum moduller; panonun modul listesini besler. */
export const moduleGroups: NavGroup[] = navGroups.filter(
  (g) => g.label !== "Panel",
);

export function findNavItem(href: string): NavItem | undefined {
  return navGroups.flatMap((g) => g.items).find((i) => i.href === href);
}
