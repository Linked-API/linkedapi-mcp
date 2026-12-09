import { OPERATION_NAME, TSaveJobParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class SaveJobTool extends OperationTool<TSaveJobParams, void> {
  public override readonly name = 'save_job' as const;
  public override readonly operationName = OPERATION_NAME.saveJob;
  protected override readonly schema = z.object({
    jobUrl: z.string().min(1),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Root action st.saveJob. Save a LinkedIn job to the account's job tracker, in the saved stage. A job that is already saved stays saved. A job that was unsaved or deleted and is saved again comes back without its earlier markedAppliedDate. Fails with saveControlNotOffered when the job's saved state cannot be changed. Returns a workflow acknowledgement; use get_workflow_result with operationName saveJob. Success has no result data.",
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
