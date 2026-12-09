import { JOB_STAGE, OPERATION_NAME, TArchiveJobParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class ArchiveJobTool extends OperationTool<TArchiveJobParams, void> {
  public override readonly name = 'archive_job' as const;
  public override readonly operationName = OPERATION_NAME.archiveJob;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
    currentStage: z.enum(Object.values(JOB_STAGE)).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.archiveJob. Move a job in the account's job tracker to the archived stage. The job keeps its markedAppliedDate, and unarchive_job takes it out of archived again. A job already archived succeeds without changes. A job that is not in the tracker fails with jobNotTracked: save it with save_job first. Returns a workflow acknowledgement; use get_workflow_result with operationName archiveJob. Success has no result data.",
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
