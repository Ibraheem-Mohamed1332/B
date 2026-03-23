import vid from '../../assets/play-circle.svg';
import artc from '../../assets/article.svg';

function InstructionsVideo({ title, type, dur, pic, translate }) {
  return (
    <a
      href="#"
      className="grid grid-cols-2 p-4 border-[0.5px] border-disabled-tertiary rounded-xl max-w-full sm:max-w-[21.875rem] overflow-hidden hover:bg-disabled-tertiary transition"
    >
      <div className="flex flex-col justify-between">
        <h4 className="text-h4 font-bold min-w-52">{title}</h4>
        <div className="flex gap-2 items-center">
          <img src={type === 'vid' ? vid : artc} alt="" aria-hidden="true" />
          <span className="text-h7 font-bold">{dur}</span>
        </div>
      </div>
      <img
        src={pic}
        alt={title}
        className={`place-self-center transform translate-x-3 ${translate ? 'translate-y-4' : ''}`}
      />
    </a>
  );
}

export default InstructionsVideo;
