import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleInquirySubmission } from '../server/apiHandlers.ts';
import { runVercelHandler } from './_adapter.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await runVercelHandler(req, res, handleInquirySubmission);
}
