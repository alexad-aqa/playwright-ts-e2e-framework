import { faker } from '@faker-js/faker';

export const newUserData = () => ({
  name: faker.person.fullName(),
  email: `student-${faker.string.uuid()}@dojo.test`,
  password: 'Student-demo-2026!',
});
