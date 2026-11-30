import {
  OPERATION_NAME,
  TFindPersonByEmailParams,
  TFindPersonByEmailResult,
} from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class FindPersonByEmailTool extends OperationTool<
  TFindPersonByEmailParams,
  TFindPersonByEmailResult
> {
  public override readonly name = 'find_person_by_email' as const;
  public override readonly operationName = OPERATION_NAME.findPersonByEmail;
  protected override readonly schema = z.object({
    email: z.string().trim().min(1).max(254),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Find the LinkedIn profile URL of the person behind an email address (st.findPersonByEmail action). Uses 10 of the user's enrichment credits, and only when a profile is found; a lookup that finds nothing is free. Use it only when the user asks to find a profile by email. With fewer than 10 credits, the call fails with insufficientEnrichmentCredits: tell the user to buy credits at https://app.linkedapi.io/enrichment. Opens no LinkedIn page and counts against no account limit. Final data is { personUrl: string | null, providerStatus: found|notFound|insufficientCredits|unavailable }. To read the profile, pass personUrl to fetch_person. Returns a workflow acknowledgement; use get_workflow_result with operationName findPersonByEmail.",
      inputSchema: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            maxLength: 254,
            description:
              'Email address to look up. Professional addresses work best; personal ones (such as gmail.com) are accepted but rarely found.',
          },
        },
        required: ['email'],
      },
    };
  }
}
