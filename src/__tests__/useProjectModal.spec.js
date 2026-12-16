import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { projects } from '../data/projects.js'
import { useProjectModal } from '../composables/useProjectModal.js'

describe('useProjectModal', () => {
  const modal = useProjectModal()
  beforeEach(() => { history.replaceState(null, '', '/'); modal.closeProject(); vi.spyOn(history, 'replaceState') })
  afterEach(() => { modal.closeProject(); vi.restoreAllMocks(); history.replaceState(null, '', '/') })

  it('opens project and writes its slug to the URL', () => {
    const project = projects[0]
    modal.openProject(project)
    expect(modal.selectedProject.value.slug).toBe(project.slug)
    expect(new URL(location.href).searchParams.get('project')).toBe(project.slug)
    expect(history.replaceState).toHaveBeenCalled()
  })
  it('closes and removes project query parameter', () => {
    modal.openProject(projects[0]); modal.closeProject()
    expect(modal.selectedProject.value).toBeNull()
    expect(new URL(location.href).searchParams.has('project')).toBe(false)
  })
  it('syncs valid slug and silently cleans an invalid slug', () => {
    history.replaceState(null, '', `/?project=${projects[0].slug}`)
    modal.syncFromUrl()
    expect(modal.selectedProject.value.slug).toBe(projects[0].slug)
    history.replaceState(null, '', '/?project=slug-tidak-valid')
    modal.syncFromUrl()
    expect(modal.selectedProject.value).toBeNull()
    expect(location.search).toBe('')
  })
})
