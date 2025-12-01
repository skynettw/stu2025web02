import { useState } from "react";
import Papa from "papaparse";
import { Chart, registerables } from "chart.js";
import { useEffect, useRef } from "react";

Chart.register(...registerables);

function App() {
  const [csvData, setCsvData] = useState([]);
  const [chartType, setChartType] = useState("line");
  const chartRef = useRef(null);
  let chartInstance = useRef(null);

  // 處理 CSV 文字輸入
  const handleCSVInput = (e) => {
    const text = e.target.value;
    Papa.parse(text, {
      complete: (result) => {
        setCsvData(result.data);
      },
      skipEmptyLines: true,
    });
  };

  // 當 csvData 或 chartType 改變時重畫圖表
  useEffect(() => {
    if (!csvData.length) return;

    const labels = csvData.slice(1).map((row) => row[0]);
    const data = csvData.slice(1).map((row) => parseFloat(row[1]));

    const ctx = chartRef.current.getContext("2d");

    // 若已有圖表先銷毀
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: chartType,
      data: {
        labels,
        datasets: [
          {
            label: csvData[0][1] || "資料",
            data,
            borderWidth: 2,
            backgroundColor: "rgba(75, 192, 192, 0.5)",
            borderColor: "rgba(75, 75, 75, 1)",
          },
        ],
      },
      options: {
        responsive: true,
      },
    });
  }, [csvData, chartType]);

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>CSV 圖表產生器（React + Chart.js）</h1>

      <textarea
        rows="6"
        className="form-control mb-3"
        placeholder="貼上 CSV，例如：&#10;Month,Sales&#10;Jan,100&#10;Feb,120"
        onChange={handleCSVInput}
      ></textarea>

      <select
        className="form-select mb-3"
        value={chartType}
        onChange={(e) => setChartType(e.target.value)}
      >
        <option value="line">折線圖 Line</option>
        <option value="bar">長條圖 Bar</option>
        <option value="pie">圓餅圖 Pie</option>
        <option value="doughnut">甜甜圈 Doughnut</option>
        <option value="radar">雷達圖 Radar</option>
      </select>

      <canvas ref={chartRef} height="100"></canvas>
    </div>
  );
}

export default App;
