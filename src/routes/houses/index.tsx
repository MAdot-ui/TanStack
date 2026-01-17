import { api, HouseList, mapHouseListFromApiToVm } from '#pods/house-list';
import { createFileRoute } from '@tanstack/react-router';
import React, { useMemo, useState } from 'react';
import classes from './index.module.css';

export const Route = createFileRoute('/houses/')({
  head: () => ({
    meta: [{ title: 'Rent a house - House list' }],
  }),
  loader: () => api.getHouseList(),
  component: RouteComponent,
});

function RouteComponent() {
  const houses = Route.useLoaderData();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredHouses = useMemo(() => {
    const mappedHouses = mapHouseListFromApiToVm(houses);
    
    // Only filter if search query has 3 or more characters
    if (searchQuery.length < 3) {
      return mappedHouses;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return mappedHouses.filter((house) =>
      house.name.toLowerCase().includes(query) ||
      house.city.toLowerCase().includes(query)
    );
  }, [houses, searchQuery]);

  return (
    <div className={classes.container}>
      <div className={classes.searchContainer}>
        <input
          type="text"
          className={classes.searchInput}
          placeholder="Buscar casas (mínimo 3 caracteres)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <HouseList houseList={filteredHouses} />
    </div>
  );
}
