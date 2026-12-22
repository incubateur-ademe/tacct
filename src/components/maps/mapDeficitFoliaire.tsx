'use client';

import { deficitFoliaireClasses } from '@/components/maps/legends/datavizLegends';
import { DeficitFoliaireTooltip } from '@/components/maps/subcomponents/tooltips';
import grecoGeoJSON from '@/lib/data/deficit_foliaire_greco.json';
import maplibregl from '@/lib/maplibre';
import { FeatureCollection, Geometry } from 'geojson';
import { ExpressionSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { RefObject, useEffect, useRef } from 'react';
import { AccessibleMapWrapper } from './AccessibleMapWrapper';

type Essence = 'feuillus' | 'resineux';

type ProprietesGreco = {
  code_greco: string;
  libelle_greco: string;
  feuillus: number;
  evolution_feuillus: 'hausse' | 'stable';
  resineux: number;
  evolution_resineux: 'hausse' | 'stable';
};

const BLANK_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {},
  layers: [{ id: 'background', type: 'background', paint: { 'background-color': '#ffffff' } }]
};

const BOUNDS: [[number, number], [number, number]] = [[-5.5, 41.2], [10.0, 51.5]];

const couleurDeficit = (valeur: number) =>
  [...deficitFoliaireClasses].reverse().find(({ min }) => valeur >= min)?.color ?? '#ffffff';

const expressionCouleur = (essence: Essence): ExpressionSpecification => {
  const [premiere, ...suivantes] = deficitFoliaireClasses;
  return [
    'step',
    ['get', essence],
    premiere.color,
    ...suivantes.flatMap(({ min, color }) => [min, color])
  ] as ExpressionSpecification;
};

export const MapDeficitFoliaire = ({
  essence,
  mapRef,
  mapContainer,
  ariaLabel,
  localisation
}: {
  essence: Essence;
  mapRef: RefObject<maplibregl.Map | null>;
  mapContainer: RefObject<HTMLDivElement | null>;
  ariaLabel: string;
  localisation: [number, number] | null;
}) => {
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const hoveredRef = useRef<string | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: BLANK_STYLE,
      attributionControl: false,
      cooperativeGestures: typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
      locale: {
        'CooperativeGesturesHandler.MobileHelpText': 'Utilisez deux doigts pour déplacer la carte',
        'Marker.Title': 'Localisation de votre territoire'
      },
      interactive: true,
      scrollZoom: false,
      dragPan: false,
      dragRotate: false,
      bounds: BOUNDS,
      fitBoundsOptions: { padding: 0 }
    });
    mapRef.current = map;

    map.on('load', () => {
      map.addSource('greco', {
        type: 'geojson',
        data: grecoGeoJSON as FeatureCollection<Geometry, ProprietesGreco>
      });
      map.addLayer({
        id: 'greco-fill',
        type: 'fill',
        source: 'greco',
        paint: { 'fill-color': expressionCouleur(essence), 'fill-opacity': 1 }
      });
      map.addLayer({
        id: 'greco-outline',
        type: 'line',
        source: 'greco',
        paint: { 'line-color': '#161616', 'line-width': 0.5 }
      });

      map.on('mousemove', 'greco-fill', (e) => {
        const proprietes = e.features?.[0]?.properties as ProprietesGreco | undefined;
        if (!proprietes) return;
        const valeur = proprietes[essence];
        const evolution = essence === 'feuillus' ? proprietes.evolution_feuillus : proprietes.evolution_resineux;
        const html = DeficitFoliaireTooltip(proprietes.libelle_greco, valeur, evolution, couleurDeficit(valeur));
        if (hoveredRef.current !== proprietes.code_greco) {
          hoveredRef.current = proprietes.code_greco;
          popupRef.current?.remove();
          popupRef.current = new maplibregl.Popup({
            closeButton: false,
            closeOnClick: false,
            maxWidth: 'none',
            className: 'popup-premier-plan'
          })
            .setLngLat(e.lngLat)
            .setHTML(html)
            .addTo(map);
        } else {
          popupRef.current?.setLngLat(e.lngLat);
        }
      });

      map.on('mouseleave', 'greco-fill', () => {
        hoveredRef.current = null;
        popupRef.current?.remove();
        popupRef.current = null;
        map.getCanvas().style.cursor = '';
      });

      map.on('mouseenter', 'greco-fill', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
    });

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
      map.fitBounds(BOUNDS, { padding: 0, animate: false });
    });
    resizeObserver.observe(mapContainer.current);

    return () => {
      resizeObserver.disconnect();
      popupRef.current?.remove();
      popupRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, [essence]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !localisation) return;
    const marker = new maplibregl.Marker({ color: '#161616', scale: 0.8 })
      .setLngLat(localisation)
      .addTo(map);
    marker.getElement().style.pointerEvents = 'none';
    return () => {
      marker.remove();
    };
  }, [essence, localisation]);

  return (
    <>
      <style jsx global>{`
        .maplibregl-popup .maplibregl-popup-content {
          box-shadow: 0px 2px 6px 0px rgba(0, 0, 18, 0.16) !important;
          border-radius: 6px !important;
          padding: 0.5rem 1rem !important;
        }
        .map-container {
          overflow: visible !important;
        }
        .popup-premier-plan {
          z-index: 2;
        }
      `}</style>
      <AccessibleMapWrapper
        ariaLabel={ariaLabel}
        style={{ position: 'relative', aspectRatio: '1.146' }}
      >
        <div ref={mapContainer} className="map-container" style={{ position: 'absolute', inset: 0 }} />
      </AccessibleMapWrapper>
    </>
  );
};
