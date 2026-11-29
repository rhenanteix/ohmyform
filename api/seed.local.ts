import { createConnection } from 'typeorm'
import { entities } from './src/entity'
import { FormEntity } from './src/entity/form.entity'
import { FormFieldEntity } from './src/entity/form.field.entity'
import { SubmissionEntity } from './src/entity/submission.entity'
import { SubmissionFieldEntity } from './src/entity/submission.field.entity'
import { VisitorEntity } from './src/entity/visitor.entity'
import { GeoLocationEmbedded } from './src/entity/embedded/geo.location.embedded'
import { DeviceEmbedded } from './src/entity/embedded/device.embedded'

void (async () => {
  const conn = await createConnection({
    type: 'sqlite',
    database: 'data.sqlite',
    synchronize: false,
    logging: false,
    entities: entities as any,
  } as any)

  const formRepo = conn.getRepository(FormEntity)
  const form = await formRepo.findOne({ where: { title: 'Pesquisa de satisfa\u00e7\u00e3o' } })
  if (!form) {
    console.log('form not found')
    process.exit(1)
  }
  console.log('form db id:', form.id)

  const field = new FormFieldEntity()
  field.form = form
  field.title = 'Qual o seu nome?'
  field.description = ''
  field.type = 'textfield'
  field.required = true
  field.idx = 0
  await conn.getRepository(FormFieldEntity).save(field)
  console.log('field created id:', field.id)

  const visitor = new VisitorEntity()
  visitor.form = form
  Object.assign(visitor, { ipAddr: '127.0.0.1' })
  await conn.getRepository(VisitorEntity).save(visitor)

  const makeSub = (content: any, type: string, pct: number) => {
    const sub = new SubmissionEntity()
    sub.form = form
    sub.visitor = visitor
    sub.ipAddr = '127.0.0.1'
    sub.tokenHash = 'x'
    sub.geoLocation = new GeoLocationEmbedded()
    sub.device = new DeviceEmbedded()
    sub.device.type = 'desktop'
    sub.device.name = 'test'
    sub.timeElapsed = 42
    sub.percentageComplete = pct
    const f = new SubmissionFieldEntity()
    f.submission = sub
    f.field = field
    f.type = type
    f.content = content
    sub.fields = [f]
    return sub
  }

  await conn.getRepository(SubmissionEntity).save(makeSub('João da Silva', 'textfield', 100))
  console.log('submission 1 created')
  await conn.getRepository(SubmissionEntity).save(makeSub('', 'tipo_inexistente', 0))
  console.log('submission 2 (unknown type, empty value) created')

  await conn.close()
  console.log('done')
})()
