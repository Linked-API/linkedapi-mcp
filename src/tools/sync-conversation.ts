import { OPERATION_NAME, TSyncConversationParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class SyncConversationTool extends OperationTool<TSyncConversationParams, unknown> {
  public override readonly name = 'sync_conversation';
  public override readonly operationName = OPERATION_NAME.syncConversation;
  protected override readonly schema = z
    .object({
      personUrl: z.string().min(1).optional(),
      threadId: z.string().min(1).max(58).optional(),
      days: z.number().int().min(1).max(90).optional(),
    })
    .refine(
      ({ personUrl, threadId }): boolean => (personUrl === undefined) !== (threadId === undefined),
      {
        message: 'Provide exactly one of personUrl and threadId.',
      },
    );

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Load the earlier message history of a one-to-one conversation with a member (st.syncConversation). Provide exactly one of personUrl and threadId. A threadId from retrieve_threads names that specific conversation; a group chat or conversation with a company or sponsored sender returns threadNotWithPerson, and an unavailable thread returns threadNotFound. Call once to load history; use get_inbox to check for new messages. After it completes, read the loaded history with get_inbox by personUrl, optionally narrowed by threadId. Polling with threadId alone returns only captured inbox messages, not the loaded history.',
      inputSchema: {
        type: 'object',
        properties: {
          personUrl: {
            type: 'string',
            description:
              "The LinkedIn URL of the person whose message history you want to load (e.g., 'https://www.linkedin.com/in/john-doe'). Provide exactly one of personUrl and threadId.",
          },
          threadId: {
            type: 'string',
            minLength: 1,
            maxLength: 58,
            description:
              'Conversation identifier from retrieve_threads or get_inbox. Provide exactly one of threadId and personUrl. Reading the loaded history afterwards still requires personUrl in get_inbox; threadId can narrow that result.',
          },
          days: {
            type: 'number',
            description:
              'Syncing period, not the depth of history: how many days new messages keep being added to the loaded history, from 1 to 90. Defaults to 30. The whole conversation is read regardless. Counted from the moment the action starts running; a reply does not extend it. Syncing the same person again keeps the history already collected and never shortens the period.',
          },
        },
      },
    };
  }
}
