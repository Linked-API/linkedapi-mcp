import { OPERATION_NAME, TUnfollowPersonParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UnfollowPersonTool extends OperationTool<TUnfollowPersonParams, void> {
  public override readonly name = 'unfollow_person';
  public override readonly operationName = OPERATION_NAME.unfollowPerson;
  protected override readonly schema = z.object({
    personUrl: z.string(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Allows you to unfollow a person (st.unfollowPerson action). A connection with the person stays; use remove_connection to remove it. Unfollowing a person you do not follow succeeds without changing anything. Every success counts toward the stPersonProfileViews limit. If this workflow is still running, do not retry this tool; retrying counts toward the stPersonProfileViews limit again.',
      inputSchema: {
        type: 'object',
        properties: {
          personUrl: {
            type: 'string',
            description:
              "Public or hashed LinkedIn URL of the person you want to unfollow. (e.g., 'https://www.linkedin.com/in/john-doe')",
          },
        },
        required: ['personUrl'],
      },
    };
  }
}
