import {api, operation, param, requestBody} from '@loopback/rest';
import {inject} from '@loopback/core';

import {PetService} from '../services';
  
import {Request} from "@loopback/rest";
import {Response} from "@loopback/rest";
import {RestBindings} from "@loopback/rest";

/**
 * The controller class is generated from OpenAPI spec with operations tagged
 * by <no-tag>.
 *
 */
@api({
  paths: {},
})
export class PetController {
    constructor(@inject('services.PetService')
    
                protected petService: PetService,
                @inject('rest.http.request') protected req: Request,
                @inject('rest.http.response') protected res: Response) {}
            
  
  /**
   *
   *
   * @param petId 
   */
  @operation('get', '/pets', {
  operationId: 'getPet',
  'x-controller-name': 'PetController',
  parameters: [
    {
      name: 'pet-id',
      in: 'query',
      required: true,
      schema: {
        type: 'string',
      },
    },
  ],
  responses: {
    '200': {
      description: 'Successful response',
    },
  },
})
  async getPet(@param({
  name: 'pet-id',
  in: 'query',
  required: true,
  schema: {
    type: 'string',
  },
}) petId: string): Promise<unknown> {
       return this.petService.getPet(pet-id) ;  
  }
}

