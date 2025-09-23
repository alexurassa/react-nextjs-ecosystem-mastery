import AppHeader from "@/components/feature/AppHeader";
import AppSidebar from "@/components/feature/AppSidebar";
import OverviewCard from "@/components/feature/OverviewCard";
import PerformanceOverviewChart from "@/components/feature/PerformanceOverviewChart";
import SaleStatsCardByCountry from "@/components/feature/SaleStatsCardByCountry";
import TeamMembersCard from "@/components/feature/TeamMembersCard";
import TopProductsTable from "@/components/feature/TopProductsTable";
import { salesByCountryData } from "@/lib/data";
import {
  DotIcon,
  NotepadTextIcon,
  PlaneLandingIcon,
  RefreshCwIcon,
  StoreIcon,
  TruckIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import GlobeImage from "@/public/globe.svg";

export default function Home() {
  const salesData = salesByCountryData;

  return (
    <div className="grid grid-cols-[300px_1fr] p-3">
      <aside className="py-4 px-3 bg-gray-100 rounded-lg">
        <AppSidebar />
      </aside>

      <section className="grid grid-rows-[80px_1fr] px-3 z-0">
        <AppHeader />

        <main className=" space-y-8 py-4">
          <div className="flex justify-between items-center gap-5">
            <div className="flex gap-3">
              <Image src={GlobeImage} alt="store logo" className="size-10" />

              <div className="grid space-y-1">
                <h4 className="text-2xl font-semibold">HealthMart</h4>
                <p className="text-gray-500 leading-none text-sm">24 Members</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="uppercase text-muted-foreground text-sm">
                #store overview
              </span>
              <DotIcon className="text-muted-foreground" />

              <span className="text-muted-foreground text-sm inline-flex items-center flex-nowrap">
                Updated:
                <span className="font-medium text-gray-500 flex items-center gap-2">
                  <span>{new Date().toLocaleTimeString()}</span>
                  <RefreshCwIcon
                    color="var(--color-blue-500)"
                    absoluteStrokeWidth={false}
                    size={15}
                  />
                </span>
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <OverviewCard
              title="Orders Provided"
              icon={<NotepadTextIcon />}
              dataItems={[
                { label: "Processing", value: 210 },
                { label: "Processed", value: 109 },
              ]}
              className="flex-1"
            />
            <OverviewCard
              title="Store Product"
              icon={<StoreIcon />}
              dataItems={[
                { label: "Total", value: "3.4K" },
                { label: "Sold out", value: 352 },
              ]}
              className="flex-1"
            />
            <OverviewCard
              title="Orders Imported"
              icon={<PlaneLandingIcon />}
              dataItems={[
                { label: "New", value: 176 },
                { label: "Total", value: 315 },
              ]}
              className="flex-1"
            />
            <OverviewCard
              title="Orders Dispatched"
              icon={<TruckIcon />}
              dataItems={[
                { label: "Total", value: 256 },
                { label: "Return", value: 49 },
              ]}
              className="flex-1"
            />
          </div>
          <div className="grid items-start justify-start grid-cols-1 md:grid-cols-[3fr_5fr] gap-8">
            <div className="grid space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-semibold leading-none">
                  Sales by Country
                </h4>
                <Link
                  href="#"
                  className="text-muted-foreground text-sm font-medium"
                >
                  View All
                </Link>
              </div>

              <div className="flex flex-wrap gap-3">
                {salesData.map((data) => (
                  <SaleStatsCardByCountry key={data.countryName} {...data} />
                ))}
              </div>
            </div>

            <div className="grid space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-semibold leading-none">
                  Performance Overview
                </h4>
                <Link
                  href="#"
                  className="text-muted-foreground text-sm font-medium"
                >
                  View All
                </Link>
              </div>

              <PerformanceOverviewChart />
            </div>
          </div>

          <div className="grid items-start justify-start grid-cols-1 md:grid-cols-[8fr_4fr] gap-8">
            <div className="grid space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-semibold leading-none">
                  Top Product sales
                </h4>
                <Link
                  href="#"
                  className="text-muted-foreground text-sm font-medium"
                >
                  View All
                </Link>
              </div>

              <TopProductsTable />
            </div>

            <TeamMembersCard />
          </div>
        </main>
      </section>
    </div>
  );
}
