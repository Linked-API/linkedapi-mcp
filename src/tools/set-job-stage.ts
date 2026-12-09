import { JOB_STAGE, JOB_STAGE_TARGET, OPERATION_NAME, TSetJobStageParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class SetJobStageTool extends OperationTool<TSetJobStageParams, void> {
  public override readonly name = 'set_job_stage' as const;
  public override readonly operationName = OPERATION_NAME.setJobStage;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
    stage: z.enum(Object.values(JOB_STAGE_TARGET)),
    currentStage: z.enum(Object.values(JOB_STAGE)).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.setJobStage. Move a job in the account's job tracker to another stage. It records a stage in the account's own tracker and submits no application. A job already in the requested stage succeeds without changes. A job that is not in the tracker fails with jobNotTracked: save it with save_job first. An archived job fails with jobArchived: unarchive it with unarchive_job first; to move an archived job to an earlier stage, unarchive it to applied and move it from there. LinkedIn decides which stages it offers for each job: stageNotAvailable means the stage is not offered – read the current stage with retrieve_tracked_jobs and ask for another; stageManagedByLinkedIn means the stage cannot be changed; stageNotHonoured means the job moved, but to another stage – do not retry, read it with retrieve_tracked_jobs. Returns a workflow acknowledgement; use get_workflow_result with operationName setJobStage. Success has no result data.",
      inputSchema: {
        type: 'object',
        properties: {
          jobUrl: {
            type: 'string',
            minLength: 1,
            description:
              "LinkedIn URL of the job. (e.g., 'https://www.linkedin.com/jobs/view/4416248954/')",
          },
          stage: {
            type: 'string',
            enum: Object.values(JOB_STAGE_TARGET),
            description:
              'Stage to move the job to: saved, inProgress, applied or interview. A job moved to inProgress is read back as clickedApply.',
          },
          currentStage: {
            type: 'string',
            enum: Object.values(JOB_STAGE),
            description:
              'Optional. The stage the job is in now, as retrieve_tracked_jobs reports it. That stage is searched first, so a correct value finds the job faster and avoids trackerTooLarge.',
          },
        },
        required: ['jobUrl', 'stage'],
      },
    };
  }
}
