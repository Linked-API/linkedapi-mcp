import {
  JOB_STAGE,
  OPERATION_NAME,
  TRetrieveTrackedJobsParams,
  TTrackedJob,
} from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class RetrieveTrackedJobsTool extends OperationTool<
  TRetrieveTrackedJobsParams,
  Array<TTrackedJob>
> {
  public override readonly name = 'retrieve_tracked_jobs' as const;
  public override readonly operationName = OPERATION_NAME.retrieveTrackedJobs;
  protected override readonly schema = z.object({
    stage: z.enum(Object.values(JOB_STAGE)),
    limit: z.number().int().min(1).max(100).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.retrieveTrackedJobs. Read one stage of the account's LinkedIn job tracker. Each job carries jobId, urn, jobUrl, title, companyName, location, workplaceType, postedDate (how long ago the job was posted, such as 3d) and markedAppliedDate (how long ago the job first reached applied or a later stage, or null; it is not proof that an application was sent). Returns a workflow acknowledgement; use get_workflow_result with operationName retrieveTrackedJobs. Final data is the job array.",
      inputSchema: {
        type: 'object',
        properties: {
          stage: {
            type: 'string',
            enum: Object.values(JOB_STAGE),
            description:
              'Stage to read: saved, draft (an application started on LinkedIn and not submitted), clickedApply (apply clicked, or moved to inProgress), applied, interview or archived.',
          },
          limit: {
            type: 'number',
            minimum: 1,
            maximum: 100,
            description: 'Optional. Number of jobs to return, from 1 to 100. Defaults to 10.',
          },
        },
        required: ['stage'],
      },
    };
  }
}
