import { Phone, TreePine } from "lucide-react";
import { PHONE_HREF } from "../data";
import { isNewYearTheme } from "../siteTheme";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";
import StandardHero from "./StandardHero";
import "../newyear.css";

const LIGHTS_SRC = "/images/newyear-lights.webp";

export default function Hero() {
  if (!isNewYearTheme) return <StandardHero />;

  return (
    <section id="top" data-site-theme="newyear-v2" className="winter-cover pt-[72px]">
      <img className="winter-lights" src={LIGHTS_SRC} alt="" width={1080} height={178} decoding="async" />
      <img className="winter-lights winter-lights-right" src={LIGHTS_SRC} alt="" width={1080} height={178} decoding="async" />
      <img className="winter-sprig" src="/images/newyear-sprig.webp" alt="" width={600} height={334} decoding="async" />
      <div className="container-x winter-container">
        <div className="winter-spread">
          <div className="winter-story">
            <p className="winter-brand">Вершина</p>
            <p className="winter-rubric">Уборка к Новому году <TreePine size={22} aria-hidden="true" /></p>
            <h1 className="sr-only">Клининг в Пскове — уборка квартир и домов</h1>
            <div className="winter-title" aria-hidden="true">
              Чисто<span className="sr-only">.</span>
              <svg className="winter-bauble" viewBox="0 12 32 32" aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="hero-bauble-green" cx="33%" cy="27%" r="78%">
                    <stop stopColor="#438b75" />
                    <stop offset=".46" stopColor="#096248" />
                    <stop offset=".78" stopColor="#096248" />
                    <stop offset="1" stopColor="#043b2d" />
                  </radialGradient>
                </defs>
                <circle cx="16" cy="28.5" r="14.75" fill="url(#hero-bauble-green)" />
                <circle cx="16" cy="6.75" r="2.65" fill="none" stroke="#926b32" strokeWidth="1.7" />
                <rect x="11.5" y="9" width="9" height="5.1" rx="1" fill="#ab854b" />
                <path d="M14 10.1v2.55m4-2.55v2.55" stroke="#e7cb8f" strokeWidth=".9" />
              </svg>
              <br /><em>в Пскове</em>
            </div>
            <p className="winter-intro"><strong>Праздник — вам. Уборка — нам.</strong> Подготовим квартиру к Новому году, чтобы у вас осталось больше времени на близких.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={PHONE_HREF} className="btn-primary">Позвонить <Phone size={16} aria-hidden="true" /></a>
              <a href="#calc" className="winter-calc">Рассчитать стоимость <span aria-hidden="true">↗</span></a>
            </div>
            <Messengers className="mt-4" />
          </div>
          <figure className="winter-postcard">
            <div className="winter-print">
              <img
                src="/images/newyear-living-room-1120.webp"
                srcSet="/images/newyear-living-room-560.webp 560w, /images/newyear-living-room-840.webp 840w, /images/newyear-living-room-1120.webp 1120w"
                sizes="(min-width: 1440px) 656px, (min-width: 900px) calc(48vw - 54px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
                alt="Чистая новогодняя гостиная, за окном — Псковский кремль и Троицкий собор. Иллюстрация"
                width={1120}
                height={1344}
                className="winter-photo"
                fetchPriority="high"
              />
              <MonthlyCleaningBadge />
            </div>
            <figcaption>Псков <span aria-hidden="true">/</span> Псковский кремль</figcaption>
          </figure>
          <dl className="winter-details">
            <div><dt>47</dt><dd>пунктов чек-листа приёмки</dd></div>
            <div><dt>48 ч</dt><dd>гарантии после уборки</dd></div>
            <div><dt>0 ₽</dt><dd>доплат на месте</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
