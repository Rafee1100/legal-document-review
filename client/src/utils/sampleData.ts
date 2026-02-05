import { Column } from '../../types';
export const SAMPLE_COLUMNS: Column[] = [
  {
    id: 'col_content_type',
    name: 'Content Type',
    type: 'text',
    prompt: 'Identify the type of the content.',
    status: 'idle',
    width: 250
  },
  {
    id: 'col_start_date',
    name: 'Contract start date',
    type: 'date',
    prompt: 'What is the start date of the contract?',
    status: 'idle',
    width: 250
  },
    {
    id: 'col_end_date',
    name: 'Contract end date',
    type: 'date',
    prompt: 'What is the end date of the contract?',
    status: 'idle',
    width: 250
  },
  {
    id: 'col_amount',
    name: 'Amount',
    type: 'number',
    prompt: 'What is the amount agreed in the contract?',
    status: 'idle',
    width: 250
  },
];