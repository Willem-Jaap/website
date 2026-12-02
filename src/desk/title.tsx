import { CM } from '~/desk/layout';

/** Handwritten large in the open middle of the mat, between the four corners */
const Title = () => (
    <div
        className="absolute flex flex-col items-center justify-center text-center text-white"
        style={{ left: 36 * CM, top: 36 * CM, width: 40 * CM, height: 40 * CM }}>
        <h1 className="font-hand text-[360px] leading-none whitespace-nowrap -rotate-3 drop-shadow-[0_8px_0_rgba(0,0,0,0.12)]">
            Willem-Jaap
        </h1>
        <p className="mt-16 font-hand text-[120px] whitespace-nowrap text-white/75 rotate-1">
            founder &amp; developer, NL
        </p>
    </div>
);

export default Title;
