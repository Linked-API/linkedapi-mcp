import { OPERATION_NAME, TFollowPersonParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class FollowPersonTool extends OperationTool<TFollowPersonParams, void> {
  public override readonly name = 'follow_person';
  public override readonly operationName = OPERATION_NAME.followPerson;
  protected override readonly schema = z.object({
    personUrl: z.string(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Allows you to follow a person (st.followPerson action). Following sends no connection request and needs nothing from the person. Following a person you already follow succeeds without changing anything. Every success counts toward the stPersonProfileViews limit. If this workflow is still running, do not retry this tool; retrying counts toward the stPersonProfileViews limit again.',
      inputSchema: {
        type: 'object',
        properties: {
          personUrl: {
            type: 'string',
            description:
              "Public or hashed LinkedIn URL of the person you want to follow. (e.g., 'https://www.linkedin.com/in/john-doe')",
          },
        },
        required: ['personUrl'],
      },
    };
  }
}
