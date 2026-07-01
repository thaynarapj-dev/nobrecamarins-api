import { NextResponse } from "next/server";
import { apiHandler } from "@/core/http/api-handler";
import { ClientsService } from "@/modules/clients/services/clients.service";
import { createClientSchema } from "@/modules/clients/validators/client.schema";

const service = new ClientsService();

export const GET = apiHandler(async () => {
  const clients = await service.list();

  return NextResponse.json(clients);
});

export const POST = apiHandler(async (request) => {
  const body = await request.json();

  const data = createClientSchema.parse(body);
  const client = await service.create(data);

  return NextResponse.json(client);
});
