export const API_ERRORS = {
  auth: {
    nameIncorrectFormat: 'Вкажіть ім’я',
    emailIncorrectFormat: 'Вкажіть коректний email',
    passwordTooShort: 'Пароль — щонайменше 8 символів',
    invalidCredentials: 'Неправильний email або пароль',
    emailAlreadyRegistered: 'Цей email уже зареєстровано',
    tooManyAttempts: 'Забагато спроб. Повторіть через 15 хвилин',
  },
} as const;
