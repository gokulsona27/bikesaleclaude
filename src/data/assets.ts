import heroShowroomImg from '../assets/images/hero_motorcycle_showroom_1798722123859.jpg';
import sportStudioImg from '../assets/images/bike_sport_vermilion_1798722123757.jpg';
import adventureStudioImg from '../assets/images/bike_adventure_sand_1798722125806.jpg';
import cruiserStudioImg from '../assets/images/bike_cruiser_obsidian_1798722125732.jpg';
import retroStudioImg from '../assets/images/bike_retro_copper_1798722124969.jpg';
import streetStudioImg from '../assets/images/bike_street_titanium_1798722127162.jpg';
import { Bike, BikeCategory } from '../types';

export const HERO_IMAGE = heroShowroomImg;

export const STUDIO_PHOTOS: Record<NonNullable<Bike['studioPhotoKey']>, string> = {
  sport: sportStudioImg,
  adventure: adventureStudioImg,
  cruiser: cruiserStudioImg,
  retro: retroStudioImg,
  street: streetStudioImg,
};

export const CATEGORY_IMAGES: Record<BikeCategory, string> = {
  Sport: sportStudioImg,
  Street: streetStudioImg,
  Adventure: adventureStudioImg,
  Cruiser: cruiserStudioImg,
  Retro: retroStudioImg,
};
