import { JOB_STAGE, OPERATION_NAME, TDeleteTrackedJobParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class DeleteTrackedJobTool extends OperationTool<TDeleteTrackedJobParams, void> {
  public override readonly name = 'delete_tracked_job' as const;
  public override readonly operationName = OPERATION_NAME.deleteTrackedJob;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
    currentStage: z.enum(Object.values(JOB_STAGE)).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.deleteTrackedJob. Remove a job from the account's job tracker permanently; the job loses its markedAppliedDate. Use it to take a job out of the tracker when unsave_job fails with saveControlNotOffered. A job that is not in the tracker fails with jobNotTracked. Returns a workflow acknowledgement; use get_workflow_result with operationName deleteTrackedJob. Success has no result data.",
      inputSchema: {
        type: 'object',
        properties: {
          jobUrl: {
            type: 'string',
            minLength: 1,
            description:
              "LinkedIn URL of the job. (e.g., 'https://www.linkedin.com/jobs/view/4416248954/')",
          },
          currentStage: {
            type: 'string',
            enum: Object.values(JOB_STAGE),
            description:
              'Optional. The stage the job is in now, as retrieve_tracked_jobs reports it. That stage is searched first, so a correct value finds the job faster and avoids trackerTooLarge.',
          },
        },
        required: ['jobUrl'],
      },
    };
  }
}
