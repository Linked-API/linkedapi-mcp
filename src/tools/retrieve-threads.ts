import { OPERATION_NAME, TRetrieveThreadsParams, TThreadSummary } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class RetrieveThreadsTool extends OperationTool<
  TRetrieveThreadsParams,
  Array<TThreadSummary>
> {
  public override readonly name = 'retrieve_threads';
  public override readonly operationName = OPERATION_NAME.retrieveThreads;
  protected override readonly schema = z.object({
    limit: z.number().int().min(1).max(500).optional(),
    newerThan: z.string().optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "List the conversations of the account's LinkedIn inbox, newest activity first (st.retrieveThreads). Returns threadId, name, lastMessageAt, hashedUrl, urn, headline and lastMessagePreview for each conversation; hashedUrl, urn, headline and lastMessagePreview can be null. Covers the Focused inbox and one-to-one conversations with a member only: group chats, conversations with a company or a sponsored sender, the Other inbox and archived conversations are not included. Nothing is stored. To load a conversation's messages, pass its hashedUrl to sync_conversation as personUrl, then read them with get_inbox and personUrl.",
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
              'Optional maximum age of the last activity: positive integer with h, d, w or mo, e.g. 12h, 5d, 2w, 3mo. Durations above three weeks must be in months; other values are rejected. Omit for no age bound.',
          },
        },
      },
    };
  }
}
