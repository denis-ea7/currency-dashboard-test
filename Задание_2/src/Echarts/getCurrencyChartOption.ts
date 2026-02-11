import type { EChartsOption } from 'echarts';
import type { CurrencyPoint } from '../data/data';

export function getCurrencyChartOption(seriesData: CurrencyPoint[]): EChartsOption {
  const months = seriesData.map((d) => d.month);
  const values = seriesData.map((d) => d.value);
  return {
    tooltip: {
      trigger: 'axis',
      formatter: (params: unknown) => {
        const p = Array.isArray(params) ? params[0] : null;
        if (!p || typeof p !== 'object') return '';
        const payload = p as { axisValue: string; value: number };
        const name = 'axisValue' in payload ? payload.axisValue : (payload as { name: string }).name;
        const val = typeof payload.value === 'number' ? payload.value : Number(payload.value);
        return `${name}<br/>${val.toFixed(2)}`;
      },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: 24, containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: months },
    yAxis: { type: 'value' },
    series: [
      {
        type: 'line',
        data: values,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
      },
    ],
  };
}

export function getAverage(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
