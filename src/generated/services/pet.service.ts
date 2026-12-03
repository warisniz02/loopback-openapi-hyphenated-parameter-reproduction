import {inject, Provider} from '@loopback/core';
import {getService} from '@loopback/service-proxy';
import {OpenapiDataSource} from '../datasources';

import {Request} from "@loopback/rest";
import {Response} from "@loopback/rest";
import {RestBindings} from "@loopback/rest";

/**
 * The service interface is generated from OpenAPI spec with operations tagged
 * by <no-tag>.
 */
export interface PetService {
  /**
   * @param petId 
   */
  getPet(petId: string): Promise<unknown>;

}

export class PetServiceProvider implements Provider<PetService> {
  constructor(
    // openapi must match the name property in the datasource json file
    @inject('datasources.openapi')
    protected dataSource: OpenapiDataSource = new OpenapiDataSource(),
  ) {}

  async value(): Promise<PetService> {
    const service = await getService<{apis: {'default': PetService}}>(
      this.dataSource,
    );
    return service.apis['default'];
  }
}
