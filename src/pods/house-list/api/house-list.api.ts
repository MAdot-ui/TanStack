import { ENV } from '#core/constants';
import { createServerFn } from '@tanstack/react-start';
import { House } from './house-list.api-model';

const url = `${ENV.BASE_API_URL}/api/houses`;

export const getHouseList = createServerFn().handler(
  async (): Promise<House[]> => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch houses: ${response.status} ${response.statusText} from ${url}`);
    }
    return response.json();
  }
);
