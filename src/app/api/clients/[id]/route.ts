import { NextResponse } from "next/server";
import { apiHandler } from "@/core/http/api-handler";
import { ClientsService } from "@/modules/clients/services/clients.service";
import { updateClientSchema } from "@/modules/clients/validators/client.schema";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

const service = new ClientsService();

export const GET = apiHandler(async (_request, context) => {
  const { id } = await (context as RouteContext).params;

  const client = await service.findById(id);

  return NextResponse.json(client);
});

export const PUT = apiHandler(async (request, context) => {
  const { id } = await (context as RouteContext).params;

  const body = await request.json();
  const data = updateClientSchema.parse(body);

  const client = await service.update(id, data);

  return NextResponse.json(client);
});

export const DELETE = apiHandler(async (_request, context) => {
  const { id } = await (context as RouteContext).params;

  const result = await service.delete(id);

  return NextResponse.json(result);
});