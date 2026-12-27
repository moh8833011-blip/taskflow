import { addDays, toDateInput } from '../utils/dates.js'

/**
 * Demo tasks used the first time the app opens.
 * Due dates are relative to today so the overdue state is visible straight away.
 */
export function createSeedTasks() {
  const today = new Date()
  const due = (offset) => toDateInput(addDays(today, offset))
  const createdAt = (minutesAgo) =>
    new Date(Date.now() - minutesAgo * 60 * 1000).toISOString()

  return [
    {
      id: 'seed-1',
      title: 'Finish the React course project',
      description:
        'Clean up the components, write the README and record a short demo video.',
      priority: 'high',
      status: 'in_progress',
      dueDate: due(2),
      createdAt: createdAt(60 * 24 * 6),
    },
    {
      id: 'seed-2',
      title: 'Study useEffect and custom hooks',
      description: 'Rewrite the data fetching logic as a custom hook and compare both versions.',
      priority: 'high',
      status: 'todo',
      dueDate: due(5),
      createdAt: createdAt(60 * 24 * 5),
    },
    {
      id: 'seed-3',
      title: 'Update the CV with the new project',
      description: 'Add TaskFlow to the projects section with the GitHub link.',
      priority: 'medium',
      status: 'todo',
      dueDate: due(-1),
      createdAt: createdAt(60 * 24 * 4),
    },
    {
      id: 'seed-4',
      title: 'Practice CSS grid for the dashboard',
      description: 'Rebuild the statistics cards with grid instead of flexbox.',
      priority: 'low',
      status: 'todo',
      dueDate: due(9),
      createdAt: createdAt(60 * 24 * 3),
    },
    {
      id: 'seed-5',
      title: 'Read the React Router documentation',
      description: 'Focus on nested routes, layout routes and the NavLink component.',
      priority: 'medium',
      status: 'done',
      dueDate: due(-4),
      createdAt: createdAt(60 * 24 * 2),
    },
    {
      id: 'seed-6',
      title: 'Write the interview notes',
      description: 'One page: what each layer does and why I chose it.',
      priority: 'low',
      status: 'done',
      dueDate: due(-7),
      createdAt: createdAt(60 * 24),
    },
  ]
}
