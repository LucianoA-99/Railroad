/**
 * Mock manual de Prisma para Jest (`jest.mock('../lib/prisma')`).
 * Expone los mismos delegados que usa la API; cada test configura `mockResolvedValue` / `mockImplementation`.
 */
const prismaMock = {
  usuarios: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn()
  },
  roles: {
    findUnique: jest.fn(),
    findFirst: jest.fn()
  },
  trenes: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  },
  estaciones: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  },
  rutas: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    findUniqueOrThrow: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  },
  rutaestacion: {
    deleteMany: jest.fn(),
    create: jest.fn()
  },
  tramoruta: {
    findMany: jest.fn(),
    count: jest.fn(),
    deleteMany: jest.fn(),
    create: jest.fn()
  },
  eventos: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findUniqueOrThrow: jest.fn()
  },
  eventotramo: {
    deleteMany: jest.fn(),
    create: jest.fn(),
    findMany: jest.fn()
  },
  posiciontren_actual: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    create: jest.fn(),
    upsert: jest.fn(),
    deleteMany: jest.fn()
  },
  trenruta: {
    deleteMany: jest.fn(),
    findFirst: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    create: jest.fn(),
    updateMany: jest.fn()
  },
  $transaction: jest.fn()
};

prismaMock.$transaction.mockImplementation(async (arg: unknown) => {
  if (typeof arg === 'function') {
    return (arg as (tx: typeof prismaMock) => Promise<unknown>)(prismaMock);
  }
  if (Array.isArray(arg)) {
    return Promise.all(arg);
  }
  return undefined;
});

export const prisma = prismaMock;
