import { ApiClient, type ApiClientOptions } from "../infra/client"
import type { ApiPath, ApiRequestBody } from "../infra/types"
import type { ApiListQueryParams } from "../contracts/types"

export const VEHICLE_ROUTES = {
    INDEX: "/api/vehicles",
    BY_ID: "/api/vehicles/{id}",
    EXPORT: "/api/vehicles/export",
    IMPORT: "/api/vehicles/import",
    GET_OWNERS: "/api/get-vehicle-owners",
    LINK_CUSTOMER: "/api/link-customer-to-vehicle",
    UNLINK_CUSTOMER: "/api/unlink-customer-from-vehicle",
} as const satisfies Record<string, ApiPath>

export class VehiclesClient extends ApiClient {
    constructor(baseUrl?: string, defaultOptions?: ApiClientOptions) {
        super(baseUrl, defaultOptions)
    }

    async list(query?: ApiListQueryParams) {
        return this.get(VEHICLE_ROUTES.INDEX, query ? { query } as never : undefined)
    }

    async create(payload: ApiRequestBody<typeof VEHICLE_ROUTES.INDEX, "post">) {
        return this.post(VEHICLE_ROUTES.INDEX, payload)
    }

    async update(id: string, payload: ApiRequestBody<typeof VEHICLE_ROUTES.BY_ID, "put">) {
        return this.put(VEHICLE_ROUTES.BY_ID, payload, { params: { id } })
    }

    async destroy(id: string) {
        return this.delete(VEHICLE_ROUTES.BY_ID, { params: { id } })
    }

    async export() {
        return this.get(VEHICLE_ROUTES.EXPORT)
    }

    async import(payload: ApiRequestBody<typeof VEHICLE_ROUTES.IMPORT, "post">) {
        return this.post(VEHICLE_ROUTES.IMPORT, payload)
    }

    async getOwners() {
        return this.get(VEHICLE_ROUTES.GET_OWNERS)
    }

    async linkCustomer(payload: ApiRequestBody<typeof VEHICLE_ROUTES.LINK_CUSTOMER, "post">) {
        return this.post(VEHICLE_ROUTES.LINK_CUSTOMER, payload)
    }

    async unlinkCustomer(payload: ApiRequestBody<typeof VEHICLE_ROUTES.UNLINK_CUSTOMER, "post">) {
        return this.post(VEHICLE_ROUTES.UNLINK_CUSTOMER, payload)
    }
}
