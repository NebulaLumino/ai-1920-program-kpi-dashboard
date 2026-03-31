import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { programName, outcomes, keyActivities, dataSources, reportingFrequency } = await req.json();

  const prompt = `You are a nonprofit program evaluation and performance management expert. Design a comprehensive KPI dashboard framework for:

Program: ${programName || "N/A"}
Outcomes / Goals: ${outcomes || "N/A"}
Key Activities: ${keyActivities || "N/A"}
Data Sources: ${dataSources || "N/A"}
Reporting Frequency: ${reportingFrequency || "Monthly"}

Create a complete KPI dashboard design including:
1. Dashboard Overview (purpose, users, decision-making context)
2. Logic Model / Theory of Change (Inputs → Activities → Outputs → Short-term Outcomes → Long-term Outcomes)
3. KPI Framework organized by category:
   - Activity/Process Metrics (how much service delivered)
   - Output Metrics (units of service provided)
   - Outcome Metrics (changes in participants — the ${outcomes || "outcomes you defined"})
   - Efficiency Metrics (cost per outcome, staff ratios)
   - Quality Metrics (satisfaction, completion rates)
4. For Each KPI: metric name, definition, data source, baseline, target, reporting frequency
5. Data Collection Plan (tools, responsibilities, data quality checks)
6. Dashboard Layout Suggestion (how to organize metrics visually — for tools like Power BI, Tableau, or even Google Data Studio)
7. Performance Review Process (how ${reportingFrequency || "reporting cadence"} reviews work — agenda, who attends, decision framework)
8. Continuous Improvement Loop (how data drives program adaptation)
9. External Reporting Templates (for funders, boards)

Format as an actionable M&E operations manual. Be specific and measurable.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
