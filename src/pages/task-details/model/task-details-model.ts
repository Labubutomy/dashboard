import { createStore, createEvent } from 'effector'
import type { Task } from '@shared/api'

export const taskLoaded = createEvent<Task>()
export const taskUpdated = createEvent<Partial<Task>>()
export const solutionSubmitted = createEvent<{ solution: string }>()
export const feedbackSubmitted = createEvent<{ rating: number; comment: string }>()
export const activeTabChanged = createEvent<'description' | 'solution' | 'validation' | 'feedback' | 'history'>()

export const $task = createStore<Task | null>(null)
export const $isLoading = createStore(false)
export const $error = createStore<string | null>(null)
export const $activeTab = createStore<'description' | 'solution' | 'validation' | 'feedback' | 'history'>('description')

$task.on(taskLoaded, (_, task) => task)
$task.on(taskUpdated, (current, updates) => current ? { ...current, ...updates } : null)
$activeTab.on(activeTabChanged, (_, tab) => tab)

export const taskDetailsModel = {
  $task,
  $isLoading,
  $error,
  $activeTab,
  taskLoaded,
  taskUpdated,
  solutionSubmitted,
  feedbackSubmitted,
  activeTabChanged,
}
