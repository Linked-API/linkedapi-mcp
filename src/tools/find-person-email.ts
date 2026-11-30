import { OPERATION_NAME, TFindPersonEmailParams, TFindPersonEmailResult } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class FindPersonEmailTool extends OperationTool<
  TFindPersonEmailParams,
  TFindPersonEmailResult
> {
  public override readonly name = 'find_person_email' as const;
  public override readonly operationName = OPERATION_NAME.findPersonEmail;
  protected override readonly schema = z
    .object({
      personUrl: z.string(),
      source: z.enum(['contactInfo', 'provider', 'contactInfoThenProvider', 'all']).optional(),
      requireWorkEmail: z.boolean().optional(),
    })
    .refine(
      ({ source, requireWorkEmail }) =>
        requireWorkEmail !== true || source === 'contactInfoThenProvider',
      { message: 'requireWorkEmail is allowed only with source contactInfoThenProvider' },
    );

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Find a person's email address by their LinkedIn profile URL (st.findPersonEmail action): from their Contact info, from an email-finding provider, or both. Contact info is free; a provider lookup uses 1 of the user's enrichment credits, and only when the provider finds an address. Use a paid source only when the user asks to find an email. With a paid source and no credits, the call fails with insufficientEnrichmentCredits: tell the user to buy credits at https://app.linkedapi.io/enrichment. Final data is { emails: [{ address, source: contactInfo|provider, type: work|personal|unknown, status?: valid|probable }], providerStatus: notRequested|noName|noCompanyDomain|companyPageLimitReached|insufficientCredits|found|notFound|unavailable }; only found uses a credit. Errors: personNotFound, selfProfileNotAllowed, limitExceeded. Returns a workflow acknowledgement; use get_workflow_result with operationName findPersonEmail.",
      inputSchema: {
        type: 'object',
        properties: {
          personUrl: {
            type: 'string',
            description:
              "Public or hashed LinkedIn URL of the person. (e.g., 'https://www.linkedin.com/in/john-doe')",
          },
          source: {
            type: 'string',
            enum: ['contactInfo', 'provider', 'contactInfoThenProvider', 'all'],
            description:
              'Where to look. contactInfo (default): only the Contact info email, free; LinkedIn shows it mostly to 1st-degree connections. provider: only the email-finding provider, paid. contactInfoThenProvider: Contact info first, the provider only when Contact info has no email. all: both, always.',
          },
          requireWorkEmail: {
            type: 'boolean',
            description:
              'Allowed only with contactInfoThenProvider. When true, a personal or unknown Contact info address still sends the person to the provider. Use contactInfoThenProvider with requireWorkEmail: true for a work address at the lowest cost. Default is false.',
          },
        },
        required: ['personUrl'],
      },
    };
  }
}
