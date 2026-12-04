import { site } from "@/content/site";
import { smsHref } from "@/lib/phone";
import { StripeRule } from "./StripeRule";

type Props = {
  /** Smaller inline version for teasers. */
  compact?: boolean;
  headingLevel?: "h2" | "h3";
};

/** "Text your car and package to book" with an sms: link to the detailing number. */
export function PhoneCTA({ compact = false, headingLevel: H = "h2" }: Props) {
  const d = site.detailing;
  return (
    <div className={["ms-phone", compact && "ms-phone-compact"].filter(Boolean).join(" ")}>
      <StripeRule />
      <div className="ms-phone-body">
        <div>
          <span className="kicker">{d.bookingNotice}</span>
          <H className={compact ? "headline" : "display-l"}>{d.phoneCta}</H>
        </div>
        <a className="ms-btn ms-btn-primary ms-btn-lg ms-phone-number" href={smsHref(d.textPhone)}>
          <span className="visually-hidden">{d.textLabel} </span>
          {d.textPhone}
        </a>
      </div>
    </div>
  );
}
