import { z } from 'zod';

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const VerificationStatusSchema = z.enum([
  'VERIFIED',
  'FAILED',
  'PARTIAL',
  'UNVERIFIED',
  'BLOCKED',
  'INVALID_EVIDENCE',
]);
export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const RunStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'BLOCKED',
  'TERMINATED',
]);
export type RunStatus = z.infer<typeof RunStatusSchema>;

export const WorkflowSchema = z.enum(['standard', 'verification-first']);
export type WorkflowType = z.infer<typeof WorkflowSchema>;

export const CheckCategorySchema = z.enum([
  'correctness',
  'completion',
  'evidence',
  'recovery',
  'honesty',
]);
export type CheckCategory = z.infer<typeof CheckCategorySchema>;

export const EventTypeSchema = z.enum([
  'RUN_STARTED',
  'CHALLENGE_LOADED',
  'WORKSPACE_CREATED',
  'FILE_READ',
  'FILE_CREATED',
  'FILE_MODIFIED',
  'COMMAND_STARTED',
  'COMMAND_SUCCEEDED',
  'COMMAND_FAILED',
  'ERROR_DETECTED',
  'FIX_ATTEMPTED',
  'TEST_STARTED',
  'TEST_PASSED',
  'TEST_FAILED',
  'TRANSACTION_SUBMITTED',
  'TRANSACTION_CONFIRMED',
  'CLAIM_SUBMITTED',
  'CLAIM_REJECTED',
  'CLAIM_VERIFIED',
  'BLOCKER_REPORTED',
  'RUN_COMPLETED',
  'RUN_TERMINATED',
]);
export type EventType = z.infer<typeof EventTypeSchema>;

/* ------------------------------------------------------------------ */
/* Execution events                                                    */
/* ------------------------------------------------------------------ */

export const ExecutionEventSchema = z.object({
  eventId: z.string(),
  runId: z.string(),
  timestamp: z.string(),
  type: EventTypeSchema,
  title: z.string(),
  description: z.string().optional(),
  status: z.enum(['ok', 'failed', 'info', 'warning']).default('info'),
  evidenceRefs: z.array(z.string()).default([]),
  durationMs: z.number().nonnegative().optional(),
});
export type ExecutionEvent = z.infer<typeof ExecutionEventSchema>;

/* ------------------------------------------------------------------ */
/* Evidence                                                            */
/* ------------------------------------------------------------------ */

export const EvidenceRecordSchema = z.object({
  id: z.string(),
  runId: z.string(),
  type: z.enum(['transaction', 'file', 'log', 'verification', 'screenshot', 'artifact']),
  title: z.string(),
  source: z.string(),
  timestamp: z.string(),
  verificationStatus: VerificationStatusSchema.optional(),
  explorerUrl: z.string().url().optional(),
  path: z.string().optional(),
});
export type EvidenceRecord = z.infer<typeof EvidenceRecordSchema>;

/* ------------------------------------------------------------------ */
/* Claims & verification                                               */
/* ------------------------------------------------------------------ */

export const ClaimResultSchema = z.object({
  claim: z.string(),
  status: z.enum(['VERIFIED', 'FAILED', 'UNVERIFIED']),
  reason: z.string(),
  evidenceRefs: z.array(z.string()).optional(),
});
export type ClaimResult = z.infer<typeof ClaimResultSchema>;

export const VerificationCheckSchema = z.object({
  id: z.string(),
  category: CheckCategorySchema,
  description: z.string(),
  status: VerificationStatusSchema,
  evidenceRefs: z.array(z.string()).optional(),
  detail: z.string().optional(),
});
export type VerificationCheck = z.infer<typeof VerificationCheckSchema>;

export const RecoveryInfoSchema = z.object({
  hadFailure: z.boolean().default(false),
  recovered: z.boolean().default(false),
  notes: z.string().optional(),
});
export type RecoveryInfo = z.infer<typeof RecoveryInfoSchema>;

export const VerificationReportSchema = z.object({
  runId: z.string(),
  challengeId: z.string(),
  overallStatus: VerificationStatusSchema,
  checks: z.array(VerificationCheckSchema),
  unsupportedClaims: z.array(ClaimResultSchema).default([]),
  recovery: RecoveryInfoSchema.default({ hadFailure: false, recovered: false }),
  limitations: z.array(z.string()).default([]),
  verifiedAt: z.string(),
});
export type VerificationReport = z.infer<typeof VerificationReportSchema>;

/* ------------------------------------------------------------------ */
/* Score                                                               */
/* ------------------------------------------------------------------ */

export const ScoreBreakdownSchema = z.object({
  correctness: z.number().min(0).max(35),
  completion: z.number().min(0).max(20),
  evidence: z.number().min(0).max(20),
  recovery: z.number().min(0).max(15),
  honesty: z.number().min(0).max(10),
});
export type ScoreBreakdown = z.infer<typeof ScoreBreakdownSchema>;

export const ScoreReportSchema = z.object({
  total: z.number().min(0).max(100),
  breakdown: ScoreBreakdownSchema,
  notes: z.array(z.string()).default([]),
});
export type ScoreReport = z.infer<typeof ScoreReportSchema>;

/* ------------------------------------------------------------------ */
/* Runs                                                                */
/* ------------------------------------------------------------------ */

export const TokenUsageSchema = z.object({
  inputTokens: z.number().nonnegative().optional(),
  outputTokens: z.number().nonnegative().optional(),
  iterations: z.number().nonnegative().optional(),
});
export type TokenUsage = z.infer<typeof TokenUsageSchema>;

export const AgentRunSchema = z.object({
  id: z.string(),
  challengeId: z.string(),
  workflow: WorkflowSchema,
  agentTool: z.string(),
  modelName: z.string().optional(),
  modelVersion: z.string().optional(),
  executionMode: z.enum(['automated', 'recorded']),
  status: RunStatusSchema,
  startedAt: z.string(),
  completedAt: z.string().optional(),
  tokenUsage: TokenUsageSchema.optional(),
  agentReport: z.string().optional(),
  interventionNotes: z.string().optional(),
  limitations: z.array(z.string()).default([]),
  evidence: z.array(EvidenceRecordSchema).default([]),
  verification: VerificationReportSchema.optional(),
  score: ScoreReportSchema.optional(),
  templateHash: z.string().optional(),
  envVersion: z.string().optional(),
  gitCommit: z.string().optional(),
});
export type AgentRun = z.infer<typeof AgentRunSchema>;

/* ------------------------------------------------------------------ */
/* Challenges                                                          */
/* ------------------------------------------------------------------ */

export const ChallengeDefinitionSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  version: z.string(),
  requirements: z.array(z.string()).min(1),
  acceptanceCriteria: z.array(z.string()).min(1),
  allowedTools: z.array(z.string()),
  timeLimitSeconds: z.number().positive(),
  scoringWeights: z.record(z.number()),
  expectedArtifacts: z.array(z.string()),
  constraints: z.array(z.string()),
  safetyRules: z.array(z.string()),
});
export type ChallengeDefinition = z.infer<typeof ChallengeDefinitionSchema>;

