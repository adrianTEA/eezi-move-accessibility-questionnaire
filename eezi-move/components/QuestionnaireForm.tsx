"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// ─── Shared input className ───────────────────────────────────────────────────
const inputCls =
  "bg-white/[0.06] border-white/[0.12] focus-visible:ring-[3px] focus-visible:ring-[#F26522]/25 focus-visible:border-[#F26522] text-sm placeholder:text-white/25 text-white/90 h-9";

const textareaCls =
  "bg-white/[0.06] border-white/[0.12] focus-visible:ring-[3px] focus-visible:ring-[#F26522]/25 focus-visible:border-[#F26522] text-sm placeholder:text-white/25 text-white/90 min-h-[80px] resize-y";

// ─── YesNo toggle ─────────────────────────────────────────────────────────────
function YesNo({
  name,
  val,
  onChange,
}: {
  name: string;
  val: boolean | undefined;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex gap-2 mb-3.5">
      {(["yes", "no"] as const).map((opt) => {
        const isYes = opt === "yes";
        const active = isYes ? val === true : val === false;
        return (
          <label
            key={opt}
            className={cn(
              "flex-1 text-center py-[0.45rem] px-3 rounded-[9px] border-2 cursor-pointer",
              "font-bold text-[0.8rem] tracking-wide select-none",
              "transition-[border-color,background-color,color,box-shadow]",
              "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#F26522]",
              isYes
                ? active
                  ? "border-green-500 text-green-400 bg-green-500/10 shadow-[0_0_15px_rgba(76,175,80,0.2)]"
                  : "border-green-500/28 text-green-500/42 bg-green-500/[0.04] hover:border-green-500/50 hover:text-green-500/60"
                : active
                ? "border-red-500 text-red-400 bg-red-500/10 shadow-[0_0_15px_rgba(244,67,54,0.2)]"
                : "border-red-500/28 text-red-500/42 bg-red-500/[0.04] hover:border-red-500/50 hover:text-red-500/60"
            )}
          >
            <input
              type="radio"
              name={name}
              value={isYes ? "Yes" : "No"}
              className="sr-only"
              onChange={() => onChange(isYes)}
              checked={active}
              readOnly={false}
            />
            {isYes ? "YES" : "NO"}
          </label>
        );
      })}
    </div>
  );
}

// ─── Conditional reveal ───────────────────────────────────────────────────────
function Reveal({
  show,
  children,
}: {
  show: boolean | undefined;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden",
        "transition-[max-height,opacity] duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
        show ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
      )}
    >
      {children}
    </div>
  );
}

// ─── Field wrapper ────────────────────────────────────────────────────────────
function F({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-3 last:mb-0">
      <Label className="text-white/48 text-[0.75rem] font-medium mb-1.5 block">
        {label}
      </Label>
      {children}
    </div>
  );
}

// ─── Location box (collection / delivery) ────────────────────────────────────
function Loc({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 hover:border-[#F26522]/25 transition-[border-color]">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-[7px] h-[7px] rounded-full bg-[#F26522] flex-shrink-0" />
        <span className="text-[0.65rem] tracking-[2px] uppercase font-bold text-[#F26522]">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

// ─── Section card ─────────────────────────────────────────────────────────────
function Section({
  num,
  title,
  desc,
  example,
  note,
  children,
}: {
  num: number;
  title: string;
  desc: string;
  example?: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mt-5 rounded-2xl border border-[#F26522]/20 bg-white/[0.04] backdrop-blur-md p-6 md:p-7",
        "shadow-[0_4px_24px_rgba(0,0,0,0.38),0_1px_4px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]",
        "hover:border-[#F26522]/35 hover:shadow-[0_8px_40px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.07)]",
        "transition-[border-color,box-shadow]"
      )}
    >
      <div className="flex items-start gap-3.5 mb-5">
        <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-[0.85rem] text-white shadow-[0_4px_14px_rgba(232,65,24,0.42)] bg-gradient-to-br from-[#E84118] to-[#F26522]">
          {num}
        </div>
        <div>
          <h2 className="text-[#F26522] font-bold text-[1.05rem] leading-snug">
            {title}
          </h2>
          <p className="text-white/52 text-[0.83rem] mt-0.5 leading-relaxed">
            {desc}
          </p>
          {example && (
            <p className="text-[#FF8C42] text-[0.78rem] italic mt-1">
              {example}
            </p>
          )}
        </div>
      </div>
      {children}
      {note && (
        <div className="mt-4 border-l-[3px] border-red-500 rounded-r-lg bg-red-500/[0.07] px-3.5 py-2.5 text-[0.78rem] text-white/60 leading-relaxed">
          ⚠️ {note}
        </div>
      )}
    </div>
  );
}

// ─── Main form ────────────────────────────────────────────────────────────────
export default function QuestionnaireForm() {
  const [sel, setSel] = useState<Record<string, boolean | undefined>>({});
  const s = (k: string) => sel[k];
  const set = (k: string) => (v: boolean) =>
    setSel((prev) => ({ ...prev, [k]: v }));

  return (
    <form
      action="https://formsubmit.co/adrian@theethicalagency.co.za"
      method="POST"
    >
      {/* FormSubmit config */}
      <input
        type="hidden"
        name="_subject"
        value="Eezi Move — Accessibility Questionnaire Submission"
      />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />

      {/* ── Client Info ─────────────────────────────────── */}
      <div className="rounded-2xl border border-[#F26522]/40 bg-gradient-to-br from-[#F26522]/14 to-[#E84118]/7 backdrop-blur-xl p-6 md:p-7 shadow-[0_8px_32px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <p className="text-[0.66rem] uppercase tracking-[3px] text-[#F26522] font-bold mb-4">
          Client Information
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <F label="Full Name *">
            <Input
              name="Full Name"
              placeholder="Your full name"
              required
              className={inputCls}
            />
          </F>
          <F label="Reference Number">
            <Input
              name="Reference Number"
              placeholder="e.g. EM-2024-001"
              className={inputCls}
            />
          </F>
        </div>
      </div>

      {/* ── Section 1: Time / Day Restrictions ──────────── */}
      <Section
        num={1}
        title="Days of Week / Time Restrictions"
        desc="Do you have any day or time restrictions at your locations?"
        example="e.g. No moving on Sunday. Storage facility, Office Park, Estate / Complex time limitations."
      >
        <p className="text-white/28 text-[0.73rem] mb-4">
          * Standard hours: Monday – Sunday (incl. public holidays) 06h00 – 20h00
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Any restrictions?">
              <YesNo
                name="time_restriction_collection"
                val={s("trc")}
                onChange={set("trc")}
              />
            </F>
            <Reveal show={s("trc")}>
              <F label="Restriction Time">
                <Input
                  name="Collection Restriction Time"
                  placeholder="e.g. 08h00 – 17h00"
                  className={inputCls}
                />
              </F>
              <F label="Restriction Day">
                <Input
                  name="Collection Restriction Day"
                  placeholder="e.g. No Sundays"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Any restrictions?">
              <YesNo
                name="time_restriction_delivery"
                val={s("trd")}
                onChange={set("trd")}
              />
            </F>
            <Reveal show={s("trd")}>
              <F label="Restriction Time">
                <Input
                  name="Delivery Restriction Time"
                  placeholder="e.g. 08h00 – 17h00"
                  className={inputCls}
                />
              </F>
              <F label="Restriction Day">
                <Input
                  name="Delivery Restriction Day"
                  placeholder="e.g. No Sundays"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 2: Ground Level ──────────────────────── */}
      <Section
        num={2}
        title="Above / Below Ground Level"
        desc="Are any of your locations above or below ground level? Confirm the floor number and whether stairs / lifts can be used."
        example="* Photos / Videos are necessary if YES."
        note="Should lifts NOT be in working condition on loading / offloading date and time, alternative arrangements at possible additional costs might be incurred."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Above / below ground?">
              <YesNo
                name="ground_collection"
                val={s("gc")}
                onChange={set("gc")}
              />
            </F>
            <Reveal show={s("gc")}>
              <F label="Floor Number">
                <Input
                  name="Collection Floor"
                  placeholder="e.g. 3rd floor / Basement 1"
                  className={inputCls}
                />
              </F>
              <F label="Stairs available?">
                <Input
                  name="Collection Stairs"
                  placeholder="Yes / No / details"
                  className={inputCls}
                />
              </F>
              <F label="Lifts available?">
                <Input
                  name="Collection Lifts"
                  placeholder="Yes / No / details"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Above / below ground?">
              <YesNo
                name="ground_delivery"
                val={s("gd")}
                onChange={set("gd")}
              />
            </F>
            <Reveal show={s("gd")}>
              <F label="Floor Number">
                <Input
                  name="Delivery Floor"
                  placeholder="e.g. 3rd floor / Basement 1"
                  className={inputCls}
                />
              </F>
              <F label="Stairs available?">
                <Input
                  name="Delivery Stairs"
                  placeholder="Yes / No / details"
                  className={inputCls}
                />
              </F>
              <F label="Lifts available?">
                <Input
                  name="Delivery Lifts"
                  placeholder="Yes / No / details"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 3: Carrying Distance ────────────────── */}
      <Section
        num={3}
        title="Carrying Distance"
        desc="What is the carrying distance from your door to where the truck can park?"
        example="If stairs / lifts are needed, please take this into account when estimating."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Carrying Distance">
              <Input
                name="Collection Carrying Distance"
                placeholder="e.g. 50 meters"
                className={inputCls}
              />
            </F>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Carrying Distance">
              <Input
                name="Delivery Carrying Distance"
                placeholder="e.g. 30 meters"
                className={inputCls}
              />
            </F>
          </Loc>
        </div>
      </Section>

      {/* ── Section 4: Hoisting ─────────────────────────── */}
      <Section
        num={4}
        title="Hoisting Services"
        desc="Do you require hoisting services? If yes, specify the items."
        example="e.g. Lifting / Lowering items over a balcony or wall due to narrow / spiral staircase."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Hoisting required?">
              <YesNo name="hoist_collection" val={s("hc")} onChange={set("hc")} />
            </F>
            <Reveal show={s("hc")}>
              <F label="Items requiring hoisting">
                <Textarea
                  name="Collection Hoisting Items"
                  placeholder="List the items…"
                  className={textareaCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Hoisting required?">
              <YesNo name="hoist_delivery" val={s("hd")} onChange={set("hd")} />
            </F>
            <Reveal show={s("hd")}>
              <F label="Items requiring hoisting">
                <Textarea
                  name="Delivery Hoisting Items"
                  placeholder="List the items…"
                  className={textareaCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 5: Height Restrictions ──────────────── */}
      <Section
        num={5}
        title="Height Restrictions"
        desc="Do you have any height restrictions? If yes, confirm the height in meters."
        example="e.g. Basement parking, low hanging trees / municipality cables, arch over entrance."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Height restriction?">
              <YesNo
                name="height_collection"
                val={s("htc")}
                onChange={set("htc")}
              />
            </F>
            <Reveal show={s("htc")}>
              <F label="Height limit (meters)">
                <Input
                  name="Collection Height Limit"
                  placeholder="e.g. 2.4m"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Height restriction?">
              <YesNo
                name="height_delivery"
                val={s("htd")}
                onChange={set("htd")}
              />
            </F>
            <Reveal show={s("htd")}>
              <F label="Height limit (meters)">
                <Input
                  name="Delivery Height Limit"
                  placeholder="e.g. 2.4m"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 6: Weight Restrictions ──────────────── */}
      <Section
        num={6}
        title="Vehicle Weight Restrictions"
        desc="Do you have any vehicle weight restrictions? If yes, confirm the limit in tons."
        example="e.g. Retirement Village, Complex, Estate, Residential road limits."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Weight restriction?">
              <YesNo
                name="weight_collection"
                val={s("wc")}
                onChange={set("wc")}
              />
            </F>
            <Reveal show={s("wc")}>
              <F label="Weight limit (tons)">
                <Input
                  name="Collection Weight Limit"
                  placeholder="e.g. 8 tons"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Weight restriction?">
              <YesNo
                name="weight_delivery"
                val={s("wd")}
                onChange={set("wd")}
              />
            </F>
            <Reveal show={s("wd")}>
              <F label="Weight limit (tons)">
                <Input
                  name="Delivery Weight Limit"
                  placeholder="e.g. 8 tons"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 7: Unpaved Road ──────────────────────── */}
      <Section
        num={7}
        title="Unpaved Road Access"
        desc="Does our truck have to drive on an unpaved road to your property?"
        example="If yes, confirm the distance and send photos / a video to your consultant."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Loc title="Collection Location">
            <F label="Unpaved road?">
              <YesNo
                name="unpaved_collection"
                val={s("uc")}
                onChange={set("uc")}
              />
            </F>
            <Reveal show={s("uc")}>
              <F label="Distance on unpaved road">
                <Input
                  name="Collection Unpaved Distance"
                  placeholder="e.g. 500m"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
          <Loc title="Delivery Location">
            <F label="Unpaved road?">
              <YesNo
                name="unpaved_delivery"
                val={s("ud")}
                onChange={set("ud")}
              />
            </F>
            <Reveal show={s("ud")}>
              <F label="Distance on unpaved road">
                <Input
                  name="Delivery Unpaved Distance"
                  placeholder="e.g. 500m"
                  className={inputCls}
                />
              </F>
            </Reveal>
          </Loc>
        </div>
      </Section>

      {/* ── Section 8: Heavy Items ───────────────────────── */}
      <Section
        num={8}
        title="Heavy Items"
        desc="Do any of your items require more than 3 men to lift and carry? If yes, please list them."
      >
        <F label="More than 3 men required?">
          <YesNo name="heavy_items" val={s("hi")} onChange={set("hi")} />
        </F>
        <Reveal show={s("hi")}>
          <F label="List the heavy items">
            <Textarea
              name="Heavy Items List"
              placeholder="e.g. Grand piano, large safe, pool table…"
              className={textareaCls}
            />
          </F>
        </Reveal>
      </Section>

      {/* ── Info tiles ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {[
          {
            icon: "📍",
            title: "Send Your Pin Location",
            body: "Send a pin location of your loading and delivery address to your consultant. GPS coordinates or a screenshot will also be helpful.",
          },
          {
            icon: "📷",
            title: "Provide Photos / Videos",
            body: "Take at least five photos or record a video of your locations and share them with your consultant.",
          },
        ].map((tile) => (
          <div
            key={tile.title}
            className="rounded-xl border border-[#F26522]/28 bg-gradient-to-br from-[#F26522]/9 to-[#E84118]/4 p-4"
          >
            <h4 className="text-[#F26522] font-semibold text-[0.88rem] mb-1.5">
              {tile.icon} {tile.title}
            </h4>
            <p className="text-white/48 text-[0.8rem] leading-relaxed">
              {tile.body}
            </p>
          </div>
        ))}
      </div>

      {/* ── Disclaimer ──────────────────────────────────── */}
      <div className="mt-4 rounded-xl border border-red-500/15 bg-red-500/[0.05] px-5 py-4 text-[0.76rem] text-white/38 leading-relaxed italic">
        * If we are misinformed by yourself regarding any access limitations and
        restrictions, which in EEZI MOVE&apos;s reasonable opinion will result
        in us being unreasonably delayed, we reserve the right to postpone
        and/or move your delivery to a time and date logistically executable.
        Storage and re-delivery fees will apply.
      </div>

      {/* ── Submit ──────────────────────────────────────── */}
      <div className="mt-10 text-center">
        <button
          type="submit"
          className={cn(
            "relative inline-flex items-center gap-2 px-11 py-3.5 rounded-full",
            "font-bold text-[0.9rem] tracking-widest uppercase text-white",
            "bg-gradient-to-r from-[#c0310c] via-[#E84118] to-[#F26522]",
            "shadow-[0_5px_32px_rgba(232,65,24,0.52)]",
            "hover:shadow-[0_10px_48px_rgba(232,65,24,0.68)] hover:-translate-y-0.5",
            "active:translate-y-0 active:shadow-[0_4px_24px_rgba(232,65,24,0.4)]",
            "transition-[transform,box-shadow]",
            "focus-visible:outline-2 focus-visible:outline-[#F26522] focus-visible:outline-offset-2"
          )}
        >
          Submit Questionnaire
        </button>
        <p className="mt-3 text-white/32 text-[0.74rem]">
          Your submission will be sent directly to our team for review.
        </p>
      </div>
    </form>
  );
}
