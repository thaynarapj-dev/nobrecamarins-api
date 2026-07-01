import { prisma } from "@/lib/prisma";
import { CreateClientDTO } from "../dto/create-client.dto";
import { UpdateClientDTO } from "../dto/update-client.dto";

const clientInclude = {
  contacts: true,
  addresses: true,
  documents: true,
} as const;

export class ClientsRepository {
  findAll() {
    return prisma.client.findMany({
      include: clientInclude,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  findById(id: string) {
    return prisma.client.findUnique({
      where: { id },
      include: clientInclude,
    });
  }

  create(data: CreateClientDTO) {
    const { contacts, addresses, documents, ...clientData } = data;

    return prisma.client.create({
      data: {
        ...clientData,
        contacts: contacts?.length
          ? {
              create: contacts,
            }
          : undefined,
        addresses: addresses?.length
          ? {
              create: addresses,
            }
          : undefined,
        documents: documents?.length
          ? {
              create: documents,
            }
          : undefined,
      },
      include: clientInclude,
    });
  }

  update(id: string, data: UpdateClientDTO) {
    return prisma.client.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return prisma.client.delete({
      where: { id },
    });
  }
}
