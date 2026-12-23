import { OPERATION_NAME, TNvRetrieveThreadsParams, TNvThreadSummary } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class NvRetrieveThreadsTool extends OperationTool<
  TNvRetrieveThreadsParams,
  Array<TNvThreadSummary>
> {
  public override readonly name = 'nv_retrieve_threads';
  public override readonly operationName = OPERATION_NAME.nvRetrieveThreads;
  protected override readonly schema = z.object({
    limit: z.number().int().min(1).max(500).optional(),
    newerThan: z.string().optional(),
    olderThan: z.string().optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "List one-to-one conversations with people in the account's Sales Navigator inbox, newest activity first (nv.retrieveThreads). Requires an active Sales Navigator subscription; otherwise returns noSalesNavigator. Returns threadId, name, lastMessageAt, hashedUrl (the person's LinkedIn URL, or null), urn, connectionDegree (1, 2, 3 or null), lastMessagePreview (or null), messageCount and isArchived. Group conversations, notes to yourself and unresolved counterparts are excluded. Stores nothing, but Sales Navigator opens the newest conversation in the inbox whenever that page loads, which marks it read and, where read receipts are on, shows the other person their message was seen; the rest of the list is read without opening anything. Pass a threadId to nv_send_message to reply in that conversation. To load message history, pass a thread's hashedUrl to nv_sync_conversation, then get_inbox.",
      inputSchema: {
        type: 'object',
        properties: {
          limit: {
            type: 'integer',
            minimum: 1,
            maximum: 500,
            description: 'Maximum number of conversations to retrieve (default 50).',
          },
          newerThan: {
            type: 'string',
            description:
              'Optional maximum age of the last message: positive integer with h, d, w or mo, e.g. 12h, 5d, 2w, 3mo. Durations above three weeks must be in months; other values are rejected. Omit for no age bound.',
          },
          olderThan: {
            type: 'string',
            description:
              'Optional minimum age of the last message, in the same format as newerThan. Must be shorter than newerThan when both are given. Omit for no age bound.',
          },
        },
      },
    };
  }
}
