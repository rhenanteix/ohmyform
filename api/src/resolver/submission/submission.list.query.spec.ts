import { SubmissionListQuery } from './submission.list.query'
import { SubmissionService } from '../../service/submission/submission.service'
import { IdService } from '../../service/id.service'
import { UserEntity } from '../../entity/user.entity'
import { FormEntity } from '../../entity/form.entity'

describe('SubmissionListQuery authorization', () => {
  const submissionService = { find: jest.fn() } as unknown as jest.Mocked<SubmissionService>
  const idService = { encode: (id: number) => String(id) }
  const cache = { add: jest.fn(), getCacheKey: (a: string, b: string) => `${a}:${b}` }
  const query = new SubmissionListQuery(
    submissionService,
    idService as unknown as IdService,
  )

  const buildUser = (roles: string[]): UserEntity =>
    ({ id: 1, roles } as unknown as UserEntity)

  const buildForm = (adminId: number): FormEntity =>
    ({ id: 1, admin: { id: adminId } as unknown as UserEntity } as unknown as FormEntity)

  beforeEach(() => submissionService.find.mockReset())

  it('allows form owner', async () => {
    submissionService.find.mockResolvedValue([[], 0])
    const result = await query.listSubmissions(
      buildUser(['user']),
      buildForm(1),
      0,
      50,
      undefined,
      cache as any,
    )
    expect(result).toBeDefined()
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(submissionService.find).toHaveBeenCalled()
  })

  it('allows admin', async () => {
    submissionService.find.mockResolvedValue([[], 0])
    await query.listSubmissions(
      buildUser(['admin']),
      buildForm(99),
      0,
      50,
      undefined,
      cache as any,
    )
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(submissionService.find).toHaveBeenCalled()
  })

  it('allows superuser', async () => {
    submissionService.find.mockResolvedValue([[], 0])
    await query.listSubmissions(
      buildUser(['superuser']),
      buildForm(99),
      0,
      50,
      undefined,
      cache as any,
    )
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(submissionService.find).toHaveBeenCalled()
  })

  it('forbids non-owner non-admin', async () => {
    submissionService.find.mockResolvedValue([[], 0])
    await expect(
      query.listSubmissions(
        buildUser(['user']),
        buildForm(99),
        0,
        50,
        undefined,
        cache as any,
      ),
    ).rejects.toThrow(/forbidden/i)
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(submissionService.find).not.toHaveBeenCalled()
  })
})
