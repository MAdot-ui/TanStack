import { useNavigate, useRouter } from '@tanstack/react-router';
import React from 'react';
import * as api from './api';
import { mapHouseFromVmToApi } from './house.mappers';
import classes from './house.module.css';
import * as viewModel from './house.vm';

interface Props {
  house: viewModel.House;
}

export const House: React.FC<Props> = (props) => {
  const { house } = props;
  const navigate = useNavigate();
  const router = useRouter();

  const handleBook = async () => {
    try {
      const apiHouse = mapHouseFromVmToApi({ ...house, isBooked: true });
      await api.bookHouse({ data: apiHouse });
      // Invalidate the houses list to refresh the data
      await router.invalidate();
      navigate({ to: '/houses' });
    } catch (error) {
      console.error({ error });
    }
  };

  const handleCancel = async () => {
    try {
      const apiHouse = mapHouseFromVmToApi({ ...house, isBooked: false });
      await api.bookHouse({ data: apiHouse });
      // Invalidate the houses list to refresh the data
      await router.invalidate();
      navigate({ to: '/houses' });
    } catch (error) {
      console.error({ error });
    }
  };

  const averageRating =
    house.reviews.length > 0
      ? house.reviews.reduce((sum, review) => sum + review.rating, 0) /
        house.reviews.length
      : 0;

  return (
    <div className={classes.root}>
      <button className={classes.backButton} onClick={() => navigate({ to: '/houses' })}>
        ← Volver
      </button>
      <h2 className={classes.name}>{house.name}</h2>
      <div className={classes.content}>
        <div className={classes.leftColumn}>
          <img
            className={classes.image}
            alt={house.name}
            src={house.imageUrl}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className={classes.middleColumn}>
          <p className={classes.description}>{house.description}</p>
          <div className={classes.info}>
            <div className={classes.infoRow}>
              <strong>Dirección:</strong> {house.address}
            </div>
            <div className={classes.infoRow}>
              <strong>Ciudad:</strong> {house.city}
            </div>
            <div className={classes.infoRow}>
              <strong>País:</strong> {house.country}
            </div>
            <div className={classes.infoRow}>
              <strong>Dormitorios:</strong> {house.bedrooms}
            </div>
            <div className={classes.infoRow}>
              <strong>Camas:</strong> {house.beds}
            </div>
            <div className={classes.infoRow}>
              <strong>Baños:</strong> {house.bathrooms}
            </div>
            <div className={classes.infoRow}>
              <strong>Precio:</strong> €{house.price}/noche
            </div>
          </div>
        </div>
        <div className={classes.rightColumn}>
          <div className={classes.amenities}>
            <h3>Comodidades</h3>
            <ul>
              {house.amenities.map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </div>
          {house.reviews.length > 0 && (
            <div className={classes.reviews}>
              <h3>
                Reseñas ({house.reviews.length}) - ⭐ {averageRating.toFixed(1)}
              </h3>
              {house.reviews.map((review) => (
                <div key={review.id} className={classes.review}>
                  <div className={classes.reviewHeader}>
                    <strong>{review.author}</strong>
                    <span>⭐ {review.rating}</span>
                    <span>{review.date}</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
          <button 
            className={`${classes.book} ${house.isBooked ? classes.secondary : classes.primary}`}
            onClick={house.isBooked ? handleCancel : handleBook}
          >
            {house.isBooked ? 'Descartar reserva' : 'Reservar'}
          </button>
        </div>
      </div>
    </div>
  );
};
