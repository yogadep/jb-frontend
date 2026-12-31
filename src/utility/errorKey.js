const BY_STATUS = {
    FETCH_ERROR: 'error.offline',
    TIMEOUT_ERROR: 'error.offline',
    400: 'error.invalid',
    401: 'error.session',
    403: 'error.forbidden',
    404: 'error.notFound',
    409: 'error.emailTaken',
    413: 'error.tooLarge',
};

export const errorKey = (error) => BY_STATUS[error?.status] ?? 'error.server';
