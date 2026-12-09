import { OPERATION_NAME, TProfileUpdateResult, TUpdateProfileIntroParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UpdateProfileIntroTool extends OperationTool<
  TUpdateProfileIntroParams,
  TProfileUpdateResult
> {
  public override readonly name = 'update_profile_intro';
  public override readonly operationName = OPERATION_NAME.updateProfileIntro;
  protected override readonly schema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    additionalName: z.string().optional(),
    headline: z.string().optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Changes the first name, last name, additional name or headline on the current account's own LinkedIn profile (st.updateProfileIntro action). Every field is optional: what you pass changes, and what you leave out keeps its current value. LinkedIn saves the intro as one form, so the intro fields you do not change, such as pronouns, the position and school shown in the intro, industry and location, are submitted again with the values they hold. Industry, location and website cannot be changed with this tool. Limits: 50 characters for each name and 220 for the headline; a value over its limit, or an empty first or last name, fails with invalidProfileValue and nothing is saved. Returns changed (the fields this call changed, with the values LinkedIn saved; {} when nothing needed changing) and differences (fields whose saved value differs from the requested one). After profileUpdateUnconfirmed the profile may or may not have changed: do not call this tool again before the current profile has been checked. If this workflow is still running, do not retry this tool.",
      inputSchema: {
        type: 'object',
        properties: {
          firstName: {
            type: 'string',
            description: 'New first name, up to 50 characters. It cannot be empty.',
          },
          lastName: {
            type: 'string',
            description: 'New last name, up to 50 characters. It cannot be empty.',
          },
          additionalName: {
            type: 'string',
            description: 'New additional name, up to 50 characters. An empty string removes it.',
          },
          headline: {
            type: 'string',
            description: 'New headline, up to 220 characters.',
          },
        },
      },
    };
  }
}
