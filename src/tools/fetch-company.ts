import { OPERATION_NAME, TFetchCompanyParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class FetchCompanyTool extends OperationTool<TFetchCompanyParams, unknown> {
  public override readonly name = 'fetch_company';
  public override readonly operationName = OPERATION_NAME.fetchCompany;
  protected override readonly schema = z.object({
    companyUrl: z.string(),
    retrieveEmployees: z.boolean().optional().default(false),
    retrievePosts: z.boolean().optional().default(false),
    retrieveDMs: z.boolean().optional().default(false),
    retrieveJobs: z.boolean().optional(),
    postsRetrievalConfig: z
      .object({
        limit: z.number().min(1).max(20).optional(),
        since: z.string().optional(),
      })
      .optional(),
    dmsRetrievalConfig: z
      .object({
        limit: z.number().min(1).max(20).optional(),
      })
      .optional(),
    jobsRetrievalConfig: z
      .object({
        limit: z.number().int().min(1).max(100).optional(),
        location: z.string().min(1).max(200).optional(),
        includeSubsidiaries: z.boolean().optional(),
        datePosted: z.enum(['anyTime', 'past24Hours', 'pastWeek', 'pastMonth']).optional(),
      })
      .optional(),
    employeesRetrievalConfig: z
      .object({
        limit: z.number().min(1).max(500).optional(),
        filter: z
          .object({
            firstName: z.string().optional(),
            lastName: z.string().optional(),
            position: z.string().optional(),
            locations: z.array(z.string()).optional(),
            industries: z.array(z.string()).optional(),
            schools: z.array(z.string()).optional(),
            connectionDegrees: z.array(z.enum(['1st', '2nd', '3rd+'])).optional(),
          })
          .optional(),
      })
      .optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Allows you to open a company page to retrieve its basic information (st.openCompanyPage action). Can optionally retrieve employees, posts, decision makers and jobs. The basic information carries urn — the permanent LinkedIn organization URN of the company (urn:li:organization:<id>); retrieved employees and decision makers carry their own member urn (urn:li:member:<id>), and retrieved posts carry urn on their author and reposter. Each of them is null when LinkedIn does not expose the identifier. Retrieved jobs are the same objects search_jobs returns; a company with no open jobs returns an empty array.',
      inputSchema: {
        type: 'object',
        properties: {
          companyUrl: {
            type: 'string',
            description:
              "Public or hashed LinkedIn URL of the company. (e.g., 'https://www.linkedin.com/company/microsoft')",
          },
          retrieveEmployees: {
            type: 'boolean',
            description:
              "Optional. Whether to retrieve the company's employees information. Default is false.",
          },
          retrievePosts: {
            type: 'boolean',
            description:
              "Optional. Whether to retrieve the company's posts information. Default is false.",
          },
          retrieveDMs: {
            type: 'boolean',
            description:
              "Optional. Whether to retrieve the company's decision makers information. Default is false.",
          },
          retrieveJobs: {
            type: 'boolean',
            description: "Optional. Whether to retrieve the company's jobs. Default is false.",
          },
          postsRetrievalConfig: {
            type: 'object',
            description:
              'Optional. Configuration for retrieving posts. Available only if retrievePosts is true.',
            properties: {
              limit: {
                type: 'number',
                description:
                  'Optional. Number of posts to retrieve. Defaults to 20, with a maximum value of 20.',
              },
              since: {
                type: 'string',
                description:
                  'Optional. ISO 8601 timestamp to filter posts published after the specified time.',
              },
            },
          },
          dmsRetrievalConfig: {
            type: 'object',
            description:
              'Optional. Configuration for retrieving decision makers. Available only if retrieveDMs is true.',
            properties: {
              limit: {
                type: 'number',
                description:
                  'Optional. Number of decision makers to retrieve. Defaults to 20, with a maximum value of 20. If a company has fewer decision makers than specified, only the available ones will be returned.',
              },
            },
          },
          jobsRetrievalConfig: {
            type: 'object',
            description:
              'Optional. Configuration for retrieving jobs. Available only if retrieveJobs is true.',
            properties: {
              limit: {
                type: 'number',
                description:
                  'Optional. Number of jobs to retrieve. Defaults to 25, with a maximum value of 100.',
              },
              location: {
                type: 'string',
                description:
                  "Optional. Where the jobs are, as a free-form location (e.g., 'San Francisco, California, United States'). Defaults to United States.",
              },
              includeSubsidiaries: {
                type: 'boolean',
                description:
                  "Optional. Also return the jobs of the companies LinkedIn groups with this one – for Microsoft, that includes GitHub – so a job may name another company; read each job's companyName. A job of another company of the group that LinkedIn marks as a near match is not returned. Default is false.",
              },
              datePosted: {
                type: 'string',
                enum: ['anyTime', 'past24Hours', 'pastWeek', 'pastMonth'],
                description:
                  'Optional. Return only jobs posted within this time. Defaults to anyTime.',
              },
            },
          },
          employeesRetrievalConfig: {
            type: 'object',
            description:
              'Optional. Configuration for retrieving employees. Available only if retrieveEmployees is true.',
            properties: {
              limit: {
                type: 'number',
                description:
                  'Optional. Maximum number of employees to retrieve. Defaults to 500, with a maximum value of 500.',
              },
              filter: {
                type: 'object',
                description:
                  'Optional. Object that specifies filtering criteria for employees. When multiple filter fields are specified, they are combined using AND logic.',
                properties: {
                  firstName: {
                    type: 'string',
                    description: 'Optional. First name of employee.',
                  },
                  lastName: {
                    type: 'string',
                    description: 'Optional. Last name of employee.',
                  },
                  position: {
                    type: 'string',
                    description: 'Optional. Job position of employee.',
                  },
                  locations: {
                    type: 'array',
                    description:
                      'Optional. Array of free-form strings representing locations. Matches if employee is located in any of the listed locations.',
                    items: { type: 'string' },
                  },
                  industries: {
                    type: 'array',
                    description:
                      'Optional. Array of enums representing industries. Matches if employee works in any of the listed industries. Takes specific values available in the LinkedIn interface.',
                    items: { type: 'string' },
                  },
                  schools: {
                    type: 'array',
                    description:
                      'Optional. Array of institution names. Matches if employee currently attends or previously attended any of the listed institutions.',
                    items: { type: 'string' },
                  },
                  connectionDegrees: {
                    type: 'array',
                    description:
                      'Optional. Array of enums representing your connection degree to the employee. Matches if the employee is at any of the listed degrees.',
                    items: {
                      type: 'string',
                      enum: ['1st', '2nd', '3rd+'],
                    },
                  },
                },
              },
            },
          },
        },
        required: ['companyUrl'],
      },
    };
  }
}
