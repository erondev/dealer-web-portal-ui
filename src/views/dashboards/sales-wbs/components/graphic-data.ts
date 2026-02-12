import type { ApexChartType } from "@/types";
import axios from "@/plugins/axios";
import { useAuthStore } from "@/stores/auth";

interface GraphicParams {
  StartDate: string;
  EndDate: string;
}

export async function getDistributedColumnChart({
  StartDate,
  EndDate,
}: GraphicParams): Promise<ApexChartType> {
  const authStore = useAuthStore();
  const user = JSON.parse(authStore.user ?? "{}");
  const UserID = user.userID;
  const response = await axios?.get("/SalesOrdersGraphic", {
    headers: {
      UserID: UserID,
      StartDate: StartDate,
      EndDate: EndDate,
    },
  });

  const data = response?.data ?? [];

  const groupMap: Record<number, string> = {
    1100: "SUBMITTED",
    1250: "IN PROCESSING",
    1400: "IN PROCESSING",
    1500: "IN PROCESSING",
    1550: "IN PROCESSING",
    1600: "IN PRODUCTION",
    1800: "SHIPPED",
    1900: "SHIPPED",
  };
  const grouped = Object.values(
    data.reduce((acc: any, item: any) => {
      const newDesc = groupMap[item.statusValue] ?? item.statusDescription;

      if (!acc[newDesc]) {
        acc[newDesc] = { statusDescription: newDesc, orderCount: 0 };
      }

      acc[newDesc].orderCount += item.orderCount;
      return acc;
    }, {})
  );

  const orderCounts = grouped.map((item: any) => item.orderCount);
  const statusDescriptions = grouped.map((item: any) => item.statusDescription);

  // --- Decide scale dynamically ---
  const maxValue = Math.max(...orderCounts, 0);
  const useLogScale = maxValue > 50;

  const distributedColumnChart: ApexChartType = {
    height: 380,
    type: "bar",

    series: [
      {
        name: "Qty",
        data: orderCounts,
      },
    ],
    options: {
      chart: {
        background: "transparent",
        height: 380,
        type: "bar",
        toolbar: {
          show: true,
        },
        events: {
          click: function (chart, w, e) {},
        },
      },
      colors: ["#D78B5D", "#63B3ED", "#4FD1C5", "#48BB78"],
      plotOptions: {
        bar: {
          columnWidth: "40%",
          distributed: true,
          borderRadius: 3,
        },
      },
      dataLabels: {
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          colors: ["#5a6980ff"],
        },
        background: {
          enabled: true,
          foreColor: "#fff",
          padding: 6,
          borderRadius: 4,
          borderWidth: 0,
          opacity: 0.7,
        },
      },

      xaxis: {
        categories: statusDescriptions,
        labels: {
          show: false,
          style: {
            colors: ["#000000ff"],
            fontSize: "14px",
          },
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        logarithmic: useLogScale,
        min: useLogScale ? 1 : 0,
        forceNiceScale: !useLogScale,
        title: {
          text: "Qty",
        },
      },
      legend: {
        offsetY: 7,
      },
      grid: {
        show: true,

        strokeDashArray: 4,
        row: {
          colors: ["transparent", "transparent"],
          opacity: 0.2,
        },
        borderColor: "#f1f3fa",
        yaxis: {
          lines: { show: true },
        },
        xaxis: {
          lines: { show: false },
        },
      },
      tooltip: {
        y: {
          formatter: (val: number) => val.toLocaleString() + " orders",
        },
      },
    },
  };

  return distributedColumnChart;
}
