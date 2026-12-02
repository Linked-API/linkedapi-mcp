import { JOB_STAGE_TARGET, OPERATION_NAME, TUnarchiveJobParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UnarchiveJobTool extends OperationTool<TUnarchiveJobParams, void> {
  public override readonly name = 'unarchive_job' as const;
  public override readonly operationName = OPERATION_NAME.unarchiveJob;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
    stage: z.enum(Object.values(JOB_STAGE_TARGET)),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.unarchiveJob. Take a job out of the archived stage of the account's job tracker into the stage you name. A job already in that stage succeeds without changes; a job in any other stage fails with jobNotArchived – move it with set_job_stage instead. LinkedIn decides which stages it offers for each job: a stage it does not offer fails with stageNotAvailable; to move an archived job to an earlier stage, unarchive it to applied and move it from there with set_job_stage. stageNotHonoured means the job moved, but to another stage – do not retry, read it with retrieve_tracked_jobs. Returns a workflow acknowledgement; use get_workflow_result with operationName unarchiveJob. Success has no result data.",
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
              'Stage to take the job into: saved, inProgress, applied or interview. There is no default.',
          },
        },
        required: ['jobUrl', 'stage'],
      },
    };
  }
}
