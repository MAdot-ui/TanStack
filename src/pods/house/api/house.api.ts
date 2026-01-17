import { ENV } from '#core/constants';
import { createServerFn } from '@tanstack/react-start';
import { House } from './house.api-model';

const url = `${ENV.BASE_API_URL}/api/houses`;

export const getHouse = createServerFn()
  .inputValidator((data: { id: string }) => data)
  .handler(
    async ({ data }): Promise<House> => {
      const response = await fetch(`${url}/${data.id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch house: ${response.status} ${response.statusText} from ${url}/${data.id}`);
      }
      return response.json();
    }
  );

export const bookHouse = createServerFn({ method: 'POST' })
  .inputValidator((house: House) => house)
  .handler(async ({ data }): Promise<boolean> => {
    const response = await fetch(`${url}/${data.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Failed to book house: ${response.status} ${response.statusText}`);
    }
    return true;
  });
