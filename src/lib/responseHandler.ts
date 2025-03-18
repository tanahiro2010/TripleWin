export const successResponse = (data: unknown) => {
    return {
        status: 200,
        body: data,
    };
};

export const errorResponse = (message: string, status: number) => {
    return {
        status,
        body: { error: message },
    };
};
