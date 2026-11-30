import { EVENT } from "../../../shared/config/event";
import salamUrl from "../../assets/words/salam-trimmed.png";
import dividerBlueUrl from "../../assets/motif/divider/divider-blue-flower-long.png";
import dividerGoldUrl from "../../assets/motif/divider/divider-gold-vine.png";
import { useI18n } from "../../i18n/I18nProvider";
import { HOST_GROUPS, HOST_TITLE, ITINERARY, ITINERARY_EN } from "./content";
import { DetailsBotanicals } from "./DetailsBotanicals";
import { useCopy } from "./useCopy";

const eyebrow = "font-semibold uppercase tracking-[0.24em] text-gold-ink";
const body = "text-[0.89rem]";
const coupleName =
  "block font-couple max-md:relative max-md:left-1/2 max-md:w-[calc(100vw-1.5rem)] max-md:-translate-x-1/2 max-md:text-[length:clamp(1.05rem,4.5vw,1.4rem)] max-md:leading-[1.5] max-md:tracking-[-0.02em] max-md:bg-[linear-gradient(to_right,transparent,var(--color-ivory)_5%,var(--color-ivory)_95%,transparent)] md:text-[clamp(1.75rem,2.8vw,2.5rem)]";
const nameLink = `${eyebrow} relative -top-1 text-navy italic`;
const actionClass =
  "inline-flex min-h-12 min-w-0 flex-1 items-center justify-center rounded-[2px] border border-navy-deep px-3 text-center text-[0.8rem] font-semibold uppercase leading-tight tracking-[0.14em] no-underline sm:px-6 sm:text-[0.9rem] sm:tracking-[0.2em]";
const primaryAction = `${actionClass} bg-navy-deep text-gold-bright hover:bg-gold-bright hover:text-navy-deep`;
const secondaryAction = `${actionClass} bg-transparent text-navy hover:bg-navy-deep hover:text-gold-bright`;

const addressParts = EVENT.venueAddress
  .split(/(?<=,) /)
  .map((part, i, all) => (i < all.length - 1 ? `${part} ` : part));

function Rule({
  imageUrl,
  rotated = false,
}: Readonly<{ imageUrl: string; rotated?: boolean }>) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[1.0rem] flex max-w-[18rem] items-center justify-center gap-[0.9rem] before:h-px before:flex-1 before:bg-current after:h-px after:flex-1 after:bg-current"
    >
      <img
        src={imageUrl}
        alt=""
        className={`h-auto w-auto ${rotated ? "rotate-180" : ""}`}
      />
    </div>
  );
}

function Ampersand({ large = false }: { large?: boolean }) {
  return (
    <p
      className={`font-script text-gold-ink leading-none ${large ? "text-[3.4rem]" : "text-[1.8rem]"}`}
    >
      &amp;
    </p>
  );
}

/** The invitation text, the couple and the event facts, from the owner-supplied copy. The couple is the focus; the families are set smaller. */
export function DetailsSection() {
  const { t, lang } = useI18n();
  const itinerary = lang === "en" ? ITINERARY_EN : ITINERARY;
  const [bride, groom] = [HOST_GROUPS.slice(0, 2), HOST_GROUPS.slice(2)];
  const { state, copy } = useCopy(
    `${EVENT.venueRoom}, ${EVENT.venueName}, ${EVENT.venueAddress}`,
  );
  const message =
    state === "copied"
      ? t.locationCopied
      : state === "failed"
        ? t.locationCopyFailed
        : "";

  const family = (groups: typeof bride) => (
    <div className="grid gap-4">
      {groups.map((group, i) => (
        <div key={i} className="grid gap-2 leading-[1.3]">
          {group.map((person) => (
            <p key={person.name} className="text-[0.9rem]">
              <span className="text-gold-ink block text-[0.65rem] font-semibold tracking-[0.2em] uppercase">
                {HOST_TITLE}
              </span>
              <span className="block font-semibold">{person.name}</span>
              <span className="block">{person.lineage}</span>
            </p>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="details-section bg-ivory text-navy [&_:focus-visible]:outline-navy"
    >
      <DetailsBotanicals />
      <div className="details-content py-[4.5rem] text-center">
        <h2 id="details-heading" className="sr-only">
          {t.navDetails}
        </h2>
        <img
          src={salamUrl}
          alt={t.detailsGreeting}
          width={900}
          height={141}
          className="mx-auto block h-auto w-[clamp(11rem,45vw,20rem)] max-w-full"
        />
        <p className="mt-5 text-[1.25rem]">Ya Qadhi Al-Hajat</p>
        <Rule imageUrl={dividerGoldUrl} />
        <p className={body}>{t.detailsIntro}</p>

        <div className="my-6 grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8">
          {family(bride)}
          <Ampersand />
          {family(groom)}
        </div>

        <p className={`mx-auto my-8 max-w-[42rem] ${body}`}>
          {t.detailsInvite}
        </p>

        <Rule imageUrl={dividerBlueUrl} />

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8">
          <p className="details-name-group">
            <span className={coupleName}>Dayangku Izyan Naqiyah</span>{" "}
            <span className={`${nameLink} text-[0.7rem]`}>Binti</span>{" "}
            <span className={coupleName}>Pengiran Haji Mohamad Jaludin</span>
          </p>
          <p className="font-script text-gold-ink text-[1.15rem] leading-none">
            {t.detailsAnd}
          </p>
          <p className="details-name-group">
            <span className={coupleName}>Nik Adam Danish</span>{" "}
            <span className={`${nameLink} text-[0.7rem]`}>Bin</span>{" "}
            <span className={coupleName}>Nik Joharris</span>
          </p>
        </div>

        <Rule imageUrl={dividerBlueUrl} rotated />

        <dl className="mt-9 grid gap-8">
          <div>
            <dt className={`${eyebrow} text-[0.85rem]`}>{t.factDate}</dt>
            <dd className={`mt-1 ${body} lining-nums`}>{t.normalDate}</dd>
            <dd className={`mt-1 ${body} lining-nums`}>{t.islamicDate}</dd>
          </div>
          <div>
            <dt className={`${eyebrow} text-[0.85rem]`}>{t.factVenue}</dt>
            <dd className={`mt-1 ${body}`}>
              <span className="block">{EVENT.venueRoom}</span>
              <span className="block">{EVENT.venueName}</span>
              {/* Each part stays on one line, so the address only ever wraps at a comma. */}
              <address className="block not-italic">
                {addressParts.map((part) => (
                  <span key={part} className="inline-block whitespace-pre-wrap">
                    {part}
                  </span>
                ))}
              </address>
            </dd>
          </div>
        </dl>

        <div className="mx-auto mt-10 flex max-w-[30rem] gap-3">
          <a
            href={EVENT.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryAction}
          >
            <span>{t.locationMapOpen}</span>
            <span className="sr-only">{t.locationNewTab}</span>
          </a>
          <button type="button" onClick={copy} className={secondaryAction}>
            {t.locationCopy}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-[1.6rem] italic">
          {message}
        </p>

        <Rule imageUrl={dividerGoldUrl} />

        <dl className="mt-9">
          <div>
            <dt className={`${eyebrow} text-[0.85rem]`}>{t.factItinerary}</dt>
            <dd className="mx-auto max-w-sm md:max-w-md">
              <ul className="mx-auto mt-4 flex max-w-[28rem] flex-col">
                {itinerary.map((entry, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 pb-6 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`before:bg-gold relative flex justify-center before:absolute before:inset-y-0 before:w-px ${
                        i < itinerary.length - 1
                          ? "after:bg-gold self-stretch after:absolute after:top-full after:h-6 after:w-px"
                          : "h-5 self-start"
                      }`}
                    >
                      <i className="bg-ivory border-gold relative z-10 mt-[0.35rem] block size-[9px] rotate-45 border" />
                    </span>
                    <span className="text-left">
                      {entry.time ? (
                        <span className="text-gold-ink block text-[0.8rem] font-semibold tracking-[0.14em]">
                          {entry.time}
                        </span>
                      ) : null}
                      <span
                        className={`${body} block leading-snug font-light text-balance`}
                      >
                        {entry.item}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
