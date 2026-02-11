import React, { useMemo, useState } from 'react';
import { Select } from '@consta/uikit/Select';
import { Card } from '@consta/uikit/Card';
import { Text } from '@consta/uikit/Text';
import { ReactECharts } from './Echarts/ReactECharts';
import { getCurrencyChartOption, getAverage } from './Echarts/getCurrencyChartOption';
import { mockData, CURRENCY_INDICATORS, type CurrencyIndicator } from './data/data';

const items = CURRENCY_INDICATORS.map((label) => ({ label, value: label }));

function App() {
  const [selected, setSelected] = useState<{ label: string; value: string } | null>(items[0]);

  const indicator = (selected?.value as CurrencyIndicator) ?? CURRENCY_INDICATORS[0];
  const seriesData = useMemo(
    () => mockData.filter((d) => d.indicator === indicator),
    [indicator]
  );
  const chartOption = useMemo(() => getCurrencyChartOption(seriesData), [seriesData]);
  const average = useMemo(
    () => getAverage(seriesData.map((d) => d.value)),
    [seriesData]
  );

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <Card form="round" shadow="shadow-m" style={{ padding: 24 }}>
        <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Select
            value={selected}
            onChange={setSelected}
            items={items}
            placeholder="Курс"
            getItemLabel={(item) => item.label}
            getItemValue={(item) => item.value}
          />
          <Text view="secondary" size="m">
            Среднее за период: {average.toFixed(2)}
          </Text>
        </div>
        <div style={{ height: 360 }}>
          <ReactECharts option={chartOption} forceResize={false} />
        </div>
      </Card>
    </div>
  );
}

export default App;
