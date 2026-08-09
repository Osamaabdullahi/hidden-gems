"use client";

import React from "react";
import { Map, ZoomControl } from "pigeon-maps";

function PointsOfInterest({ longitude, latitude }) {
  const hasCoords = Number.isFinite(latitude) && Number.isFinite(longitude);
  const center = hasCoords ? [latitude, longitude] : [-1.2641, 36.8034];

  return (
    <div className="w-full h-full">
      <Map key={`${latitude}-${longitude}`} defaultCenter={center} defaultZoom={13}>
        <ZoomControl />
      </Map>
    </div>
  );
}
export default PointsOfInterest;
