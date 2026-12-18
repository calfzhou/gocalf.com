import { useState } from 'react';
import { Button, Grid, Result, Row, Slider, Stack } from 'sidera/ui';

const percent = n => `${n}%`;
// 每种方案各有 100 人；以百分之一百分点计算，避免临界点的浮点误差。
const total = (mild, advantage) => 100 * (69 + advantage) + mild * (87 - 69);
const points = n => Number((n / 100).toFixed(2));

export default function Simulator() {
  const [a, setA] = useState(25);
  const [b, setB] = useState(75);
  const [advantage, setAdvantage] = useState(6);
  const rateA = total(a, advantage), rateB = total(b, 0);
  const diff = rateA - rateB;
  const verdict = !diff ? '总体持平' : diff < 0 && advantage > 0 ? '总体反转' : diff < 0 ? '总体 B 更高' : '总体 A 更高';
  return <Stack>
    <Grid columns={2}>
      <Slider label="方案 A · 轻症人数" min={1} max={99} value={a} onValueChange={setA} formatValue={n => `${n} 人`} hint={`其余 ${100 - a} 人为重症。`} />
      <Slider label="方案 B · 轻症人数" min={1} max={99} value={b} onValueChange={setB} formatValue={n => `${n} 人`} hint={`其余 ${100 - b} 人为重症。`} />
    </Grid>
    <Slider label="方案 A 在每个分组中的治愈率优势" min={0} max={13} value={advantage} onValueChange={setAdvantage} formatValue={n => `${n} 个百分点`} />
    <Row>
      <Button onClick={() => { setA(50); setB(50); }}>让两种方案的轻重症各半</Button>
      <Button variant="quiet" onClick={() => { setA(25); setB(75); setAdvantage(6); }}>恢复初始示例</Button>
    </Row>
    <table aria-label="分组与总体的预期治愈率">
      <thead><tr><th scope="col">预期治愈率</th><th scope="col">方案 A</th><th scope="col">方案 B</th></tr></thead>
      <tbody>{[['轻症', 87 + advantage, 87], ['重症', 69 + advantage, 69], ['总体', points(rateA), points(rateB)]].map(([label, ra, rb]) =>
        <tr key={label}><th scope="row">{label}</th><td>{percent(ra)}</td><td>{percent(rb)}</td></tr>
      )}</tbody>
    </table>
    <Result label={verdict} tone={diff < 0 && advantage > 0 ? 'warning' : 'neutral'}>
      <span aria-live="polite">{advantage ? `分开看，A 在两组都高 ${advantage} 个百分点。` : '分开看，A 和 B 在两组都持平。'}{diff ? `合起来，A 比 B ${diff > 0 ? '高' : '低'} ${points(Math.abs(diff))} 个百分点。` : '合起来，两种方案的治愈率相同。'}</span>
    </Result>
  </Stack>;
}
