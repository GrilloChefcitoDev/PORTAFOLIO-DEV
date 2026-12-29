import type { ProjectStatus } from '../types/studio';

export function statusClassName(status: ProjectStatus): string {
  const norm = status.replace(/\s*\/\s*/g, '-').replace(/\s+/g, '-');
  return `status-pill st-${norm}`;
}
