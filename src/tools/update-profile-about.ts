import { OPERATION_NAME, TProfileUpdateResult, TUpdateProfileAboutParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UpdateProfileAboutTool extends OperationTool<
  TUpdateProfileAboutParams,
  TProfileUpdateResult
> {
  public override readonly name = 'update_profile_about';
  public override readonly operationName = OPERATION_NAME.updateProfileAbout;
  protected override readonly schema = z.object({
    about: z.string(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Replaces the About section of the current account's own LinkedIn profile with the given text (st.updateProfileAbout action). If About already holds that text, nothing is saved. LinkedIn saves the About text together with the skills listed in the About section, so those skills are submitted again, unchanged. Limit: 2,600 characters; a longer text fails with invalidProfileValue and nothing is saved. Returns changed (about with the text LinkedIn saved; {} when nothing needed changing) and differences (empty unless the saved text differs from the requested one). After profileUpdateUnconfirmed the profile may or may not have changed: do not call this tool again before the current profile has been checked. If this workflow is still running, do not retry this tool.",
      inputSchema: {
        type: 'object',
        properties: {
          about: {
            type: 'string',
            description: 'New About text, up to 2,600 characters. It replaces the current text.',
          },
        },
        required: ['about'],
      },
    };
  }
}
