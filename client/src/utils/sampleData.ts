import { Column } from '../../types';
export const SAMPLE_COLUMNS: Column[] = [
  {
    id: 'col_sample_investor',
    name: 'Content Type',
    type: 'text',
    prompt: 'Identify the type of the content.',
    status: 'idle',
    width: 250
  },
  {
    id: 'col_sample_date',
    name: 'Contract start date',
    type: 'date',
    prompt: 'What is the start date of the contract?',
    status: 'idle',
    width: 250
  },
    {
    id: 'col_sample_date',
    name: 'Contract end date',
    type: 'date',
    prompt: 'What is the end date of the contract?',
    status: 'idle',
    width: 250
  },
  {
    id: 'col_sample_commitment',
    name: 'Amount',
    type: 'number',
    prompt: 'What is the amount agreed in the contract?',
    status: 'idle',
    width: 250
  },
];