import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Charts({ data }) {
  return (
    <LineChart width={500} height={250} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="amount" />
    </LineChart>
  );
}