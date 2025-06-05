
'use server';
/**
 * @fileOverview AI flow for predicting student performance.
 *
 * - predictStudentPerformance - A function to predict student performance based on various factors.
 * - PredictStudentPerformanceInput - The input type for the prediction.
 * - PredictStudentPerformanceOutput - The output type for the prediction.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define more comprehensive input based on available data
const PredictStudentPerformanceInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  currentGrade: z.string().optional().describe('The current grade or year of the student.'),
  attendancePercentage: z.number().optional().min(0).max(100).describe('The student\'s attendance percentage.'),
  previousExamScores: z.array(z.object({
    subject: z.string(),
    score: z.number().min(0).max(100),
    term: z.string(),
  })).optional().describe('An array of previous exam scores.'),
  assignmentCompletionRate: z.number().optional().min(0).max(100).describe('Percentage of assignments completed.'),
  coCurricularActivities: z.array(z.string()).optional().describe('List of co-curricular activities the student participates in.'),
  // Add other relevant factors like behavioral notes, learning pace, etc.
  // For a real-world scenario, this would likely involve fetching data from a database using a tool.
});
export type PredictStudentPerformanceInput = z.infer<typeof PredictStudentPerformanceInputSchema>;

const PredictStudentPerformanceOutputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  predictedPerformanceLevel: z.enum(['Excellent', 'Good', 'Average', 'Needs Improvement', 'At Risk'])
    .describe('The predicted overall performance level for the upcoming period/exams.'),
  confidenceScore: z.number().min(0).max(1).describe('The confidence level of the prediction (0 to 1).'),
  keyFactorsPositive: z.array(z.string()).describe('Key factors positively influencing the prediction.'),
  keyFactorsNegative: z.array(z.string()).describe('Key factors negatively influencing the prediction or areas of concern.'),
  recommendations: z.array(z.string()).optional().describe('Suggested interventions or areas of focus.'),
});
export type PredictStudentPerformanceOutput = z.infer<typeof PredictStudentPerformanceOutputSchema>;

export async function predictStudentPerformance(input: PredictStudentPerformanceInput): Promise<PredictStudentPerformanceOutput> {
  // In a real application, you might fetch more student data here using a service/tool
  // before calling the flow, or the flow itself might use tools.
  return predictStudentPerformanceFlow(input);
}

// Placeholder for a tool that could fetch detailed student records
// const getStudentRecordsTool = ai.defineTool(
//   {
//     name: 'getStudentRecords',
//     description: 'Fetches detailed academic and behavioral records for a given student ID.',
//     inputSchema: z.object({ studentId: z.string() }),
//     outputSchema: z.object({ /* Define detailed student record structure here */ }),
//   },
//   async ({ studentId }) => {
//     // Implement database call or service interaction here
//     console.log(`Fetching records for student ${studentId}...`);
//     return {
//       // mock student record data
//       attendance: 95,
//       grades: [{ subject: 'Math', score: 88 }, { subject: 'Science', score: 92 }],
//       behaviorNotes: "Proactive in class, sometimes distracts others."
//     };
//   }
// );


const prompt = ai.definePrompt({
  name: 'predictStudentPerformancePrompt',
  input: {schema: PredictStudentPerformanceInputSchema},
  output: {schema: PredictStudentPerformanceOutputSchema},
  // tools: [getStudentRecordsTool], // Uncomment if using a tool
  prompt: `You are an AI educational analyst. Based on the provided student data, predict their future academic performance.
  
  Student ID: {{{studentId}}}
  Current Grade: {{#if currentGrade}}{{currentGrade}}{{else}}N/A{{/if}}
  Attendance: {{#if attendancePercentage}}{{attendancePercentage}}%{{else}}N/A{{/if}}
  Assignment Completion: {{#if assignmentCompletionRate}}{{assignmentCompletionRate}}%{{else}}N/A{{/if}}

  Previous Exam Scores:
  {{#if previousExamScores}}
    {{#each previousExamScores}}
    - Subject: {{{subject}}}, Score: {{{score}}}, Term: {{{term}}}
    {{/each}}
  {{else}}
    No previous exam scores provided.
  {{/if}}

  Co-curricular Activities:
  {{#if coCurricularActivities}}
    {{#each coCurricularActivities}}
    - {{{this}}}
    {{/each}}
  {{else}}
    No co-curricular activities listed.
  {{/if}}

  Analyze all available data points. Consider how factors like attendance, past performance, and engagement in activities might correlate with future success.
  Provide a predicted performance level, a confidence score for your prediction, key positive and negative factors, and actionable recommendations if applicable.
  If critical data (e.g., past scores, attendance) is missing, your confidence score should be lower, and you should mention this.
  
  Structure your output according to the defined schema.
  For example, if you predict 'Good' performance with 80% confidence, and the student has good attendance but struggles with one subject, reflect that in key factors and recommendations.
  `,
});

const predictStudentPerformanceFlow = ai.defineFlow(
  {
    name: 'predictStudentPerformanceFlow',
    inputSchema: PredictStudentPerformanceInputSchema,
    outputSchema: PredictStudentPerformanceOutputSchema,
  },
  async (input) => {
    // If a tool was used, its invocation would happen here or be decided by the LLM.
    // For example:
    // if (some_condition_or_llm_decides) {
    //   const studentRecords = await getStudentRecordsTool({ studentId: input.studentId });
    //   // Augment input with studentRecords
    //   input = { ...input, ...studentRecords };
    // }

    const {output} = await prompt(input);

    // Basic fallback if output is null, though with a well-defined schema and prompt,
    // the model should generally return structured data.
    if (!output) {
        console.error("Prediction flow did not return an output.");
        return {
            studentId: input.studentId,
            predictedPerformanceLevel: 'Needs Improvement', // Default fallback
            confidenceScore: 0.1,
            keyFactorsPositive: ["Data insufficient for full analysis"],
            keyFactorsNegative: ["Critical data missing"],
            recommendations: ["Collect more comprehensive student data for accurate prediction."]
        };
    }
    return output;
  }
);
