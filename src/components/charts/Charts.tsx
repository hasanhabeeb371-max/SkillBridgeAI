import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SkillGapItem } from '../../types';

const tooltipStyle = {
  backgroundColor: 'var(--bg-card)',
  borderColor: 'var(--border-strong)',
  borderRadius: '10px',
  fontSize: '12px',
  color: 'var(--text-primary)',
  boxShadow: '0 12px 30px -10px rgba(0,0,0,0.45)',
};

export const SkillRadarChart: React.FC<{ data: SkillGapItem[]; height?: number }> = ({
  data,
  height = 290,
}) => {
  const chartData = data.slice(0, 8).map((item) => ({
    skill: item.skill.length > 12 ? `${item.skill.slice(0, 11)}…` : item.skill,
    Current: item.current,
    Required: item.required,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={chartData} outerRadius="72%">
        <PolarGrid stroke="rgba(148,163,184,0.18)" />
        <PolarAngleAxis
          dataKey="skill"
          tick={{ fill: 'var(--text-secondary)', fontSize: 11, fontWeight: 500 }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
          axisLine={false}
        />
        <Radar
          name="Required"
          dataKey="Required"
          stroke="#06B6D4"
          strokeWidth={2}
          fill="#06B6D4"
          fillOpacity={0.14}
        />
        <Radar
          name="Current"
          dataKey="Current"
          stroke="#8B5CF6"
          strokeWidth={2.2}
          fill="#8B5CF6"
          fillOpacity={0.32}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export const SkillComparisonBarChart: React.FC<{
  data: SkillGapItem[];
  height?: number;
}> = ({ data, height = 300 }) => (
  <ResponsiveContainer width="100%" height={height}>
    <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
      <XAxis
        dataKey="skill"
        tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        domain={[0, 100]}
        tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(148,163,184,0.06)' }} />
      <Legend wrapperStyle={{ fontSize: '12px' }} />
      <Bar dataKey="current" name="Current" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={26} />
      <Bar dataKey="required" name="Required" fill="#06B6D4" radius={[6, 6, 0, 0]} maxBarSize={26} />
    </BarChart>
  </ResponsiveContainer>
);

export const LearningProgressAreaChart: React.FC<{
  data: { month: string; readiness: number; score: number }[];
  height?: number;
}> = ({ data, height = 270 }) => (
  <ResponsiveContainer width="100%" height={height}>
    <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
      <defs>
        <linearGradient id="sbPurple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.38} />
          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="sbCyan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.28} />
          <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
      <XAxis
        dataKey="month"
        tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        domain={[0, 100]}
        tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <Tooltip contentStyle={tooltipStyle} />
      <Legend wrapperStyle={{ fontSize: '12px' }} />
      <Area
        type="monotone"
        dataKey="readiness"
        name="Career Readiness %"
        stroke="#8B5CF6"
        strokeWidth={2.2}
        fill="url(#sbPurple)"
      />
      <Area
        type="monotone"
        dataKey="score"
        name="Skill Score %"
        stroke="#06B6D4"
        strokeWidth={2}
        fill="url(#sbCyan)"
      />
    </AreaChart>
  </ResponsiveContainer>
);

export const WeeklyActivityBarChart: React.FC<{
  data: { day: string; hours: number }[];
  height?: number;
}> = ({ data, height = 220 }) => (
  <ResponsiveContainer width="100%" height={height}>
    <BarChart data={data} margin={{ top: 8, right: 6, left: -22, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
      <XAxis
        dataKey="day"
        tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
        unit="h"
      />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val: number) => [`${val} hrs`, 'Study time']}
        cursor={{ fill: 'rgba(139,92,246,0.08)' }}
      />
      <Bar dataKey="hours" name="Hours" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={32} />
    </BarChart>
  </ResponsiveContainer>
);

export const AssessmentScoresChart: React.FC<{
  data: { name: string; score: number }[];
  height?: number;
}> = ({ data, height = 240 }) => (
  <ResponsiveContainer width="100%" height={height}>
    <BarChart data={data} margin={{ top: 8, right: 6, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
      <XAxis
        dataKey="name"
        tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        domain={[0, 100]}
        tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
        axisLine={false}
        tickLine={false}
        unit="%"
      />
      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(6,182,212,0.08)' }} />
      <Bar dataKey="score" name="Score %" fill="#06B6D4" radius={[6, 6, 0, 0]} maxBarSize={36} />
    </BarChart>
  </ResponsiveContainer>
);
