import { faker } from '@faker-js/faker';

export const generateRandomEmail = (): string => {
    return faker.internet.email();
}

export const generateRandomPassword = (): string => {
    return faker.internet.password();
}