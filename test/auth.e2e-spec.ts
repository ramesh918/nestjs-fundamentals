import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest'
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Authentication Service', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('handles the signup request', async () => {
    const emailGiven = "ramesh123@gmail.com"
    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: emailGiven, password: "ramesh@312" })
      .expect(201);
    const { id, email } = res.body;
    expect(id).toBeDefined();
    expect(email).toEqual(emailGiven);
  });

  it(`signup as a new user, check whoamia`, async()=>{

    const email = "raesae@gmail.com";
    const res = await request(app.getHttpServer())
    .post('/auth/signup')
    .send({email, password:"rames@424"})
    .expect(201)

    const cookie = res.get('Set-Cookie')

    const {body} = await request(app.getHttpServer())
    .get('/auth/whoami')
    .set('Cookie', cookie as any)
    .expect(200)


   expect(body.email).toEqual("raesae@gmail.com")


  })


  it('signup as a new user then get the currently logged in user', async () => {
    const email = 'asdf@asdf.com';

    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email, password: 'asdf' })
      .expect(201);

    const cookie = res.get('Set-Cookie');

    const { body } = await request(app.getHttpServer())
      .get('/auth/whoami')
      .set('Cookie', cookie as any)
      .expect(200);

    expect(body.email).toEqual(email);
  });
});
