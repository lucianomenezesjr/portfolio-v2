import {Composition, registerRoot} from 'remotion';
import {ProjectFilm} from './ProjectFilm';
import {ProjectFilmV2} from './ProjectFilmV2';

export const RemotionRoot=()=> <>
  <Composition id="ProjectFilm001" component={ProjectFilm} durationInFrames={900} fps={30} width={1920} height={1080} />
  <Composition id="ProjectFilm002" component={ProjectFilmV2} durationInFrames={1260} fps={30} width={1920} height={1080} />
</>;

registerRoot(RemotionRoot);
export default RemotionRoot;
