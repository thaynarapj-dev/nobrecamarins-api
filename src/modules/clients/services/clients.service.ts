import { AppError } from "@/core/errors/AppError";
import { CreateClientDTO } from "../dto/create-client.dto";
import { UpdateClientDTO } from "../dto/update-client.dto";
import { ClientsRepository } from "../repositories/clients.repository";

export class ClientsService {
  constructor(private readonly repository = new ClientsRepository()) {}

  async list() {
    return this.repository.findAll();
  }

  async findById(id: string) {
    const client = await this.repository.findById(id);

    if (!client) {
      throw new AppError("Cliente não encontrado", 404);
    }

    return client;
  }

  async create(data: CreateClientDTO) {
    return this.repository.create(data);
  }

  async update(id: string, data: UpdateClientDTO) {
    await this.findById(id);

    return this.repository.update(id, data);
  }

  async delete(id: string) {
    await this.findById(id);

    await this.repository.delete(id);

    return { message: "Cliente removido com sucesso" };
  }
}