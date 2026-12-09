import { OPERATION_NAME, TUnsaveJobParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UnsaveJobTool extends OperationTool<TUnsaveJobParams, void> {
  public override readonly name = 'unsave_job' as const;
  public override readonly operationName = OPERATION_NAME.unsaveJob;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.unsaveJob. Unsave a LinkedIn job, taking it out of the account's job tracker; the job loses its markedAppliedDate. A job that is not saved stays unsaved. When it fails with saveControlNotOffered, use delete_tracked_job to take the job out of the tracker. Returns a workflow acknowledgement; use get_workflow_result with operationName unsaveJob. Success has no result data.",
      inputSchema: {
        type: 'object',
        properties: {
          jobUrl: {
            type: 'string',
            minLength: 1,
            description:
              "LinkedIn URL of the job. (e.g., 'https://www.linkedin.com/jobs/view/4416248954/')",
          },
        },
        required: ['jobUrl'],
      },
    };
  }
}
