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
    olderThan: z.string().optional(),
    folder: z.enum(['focused', 'other', 'archived', 'spam']).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "List one-to-one conversations with members in the account's LinkedIn inbox, newest activity first (st.retrieveThreads). The folder selects focused (default), other, archived or spam. On LinkedIn's new messaging page only focused is supported; an unavailable mailbox returns folderUnavailable without reading anything and must not be retried. Returns threadId, name, lastMessageAt, hashedUrl, urn, headline, lastMessagePreview, threadUrl, isInMail, isStarred, isMuted and isPendingMessageRequest; all except threadId, name and lastMessageAt can be null. Group chats and conversations with a company or a sponsored sender are excluded. Nothing is stored. It can open the conversations it reads, marking them read and sending read receipts where enabled. To load a conversation's messages, pass its threadId or hashedUrl (as personUrl) to sync_conversation. Read the loaded history with get_inbox by personUrl, optionally narrowed by threadId; threadId alone returns only captured inbox messages.",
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
          olderThan: {
            type: 'string',
            description:
              'Optional minimum age of the last activity, in the same format as newerThan. Must be shorter than newerThan when both are given. Omit for no age bound.',
          },
          folder: {
            type: 'string',
            enum: ['focused', 'other', 'archived', 'spam'],
            description:
              "Mailbox to read: focused (default), other, archived or spam. Only focused is supported on LinkedIn's new messaging page; an unavailable folder returns folderUnavailable without reading anything.",
          },
        },
      },
    };
  }
}
