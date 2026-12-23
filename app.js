// ভ্রমণের খেরোখাতা: shared trip expenses. No build step; Firebase settings live in config.js.
import { html, render, Component as Base } from './preact.js';

class DCLogic extends Base {
  render() { return view(this.renderVals()); }
}

const view = (v) => html`
<div class="tk" style="height: 100dvh; box-sizing: border-box; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; position: relative; background: #EEF1EF; color: #14201A; font-family: 'Anek Bangla', 'Noto Sans Bengali', sans-serif; font-size: 16px; line-height: 1.4">

<header style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px 12px">
<div style="display: flex; align-items: center; gap: 10px; min-width: 0">
<svg width="34" height="40" viewBox="0 0 34 40" aria-hidden="true" style="flex: none"><rect x="1" y="1" width="32" height="38" rx="4" fill="#A3201F"></rect><path d="M9 1v38" stroke="#7A1213" stroke-width="2"></path><path d="M14 7.500h14M14 32.500h14" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="3 2.500"></path><rect x="14" y="13" width="14" height="13" rx="1.500" fill="#FFFFFF"></rect><path d="M17 17.500h8M17 21.500h5" stroke="#A3201F" stroke-width="1.600"></path></svg>
<div style="min-width: 0">
<h1 style="font-size: 21px; font-weight: 700; line-height: 1.25">ভ্রমণের খেরোখাতা</h1>
${v.trip ? html`
<p style="font-size: 14px; color: #55635C; line-height: 1.3; overflow-wrap: anywhere">${v.trip}</p>
` : null}
</div>
</div>
<button onClick=${v.goPeople} style="flex: none; min-height: 44px; max-width: 118px; padding: 6px 14px; border: 1px solid #C3CDC8; border-radius: 22px; background: #FFFFFF; font-size: 15px; font-weight: 600">${v.meLabel}</button>
</header>

${v.offline ? html`
<p role="status" style="margin: 0 20px 10px; background: #FFF3CC; border-radius: 10px; padding: 8px 14px; font-size: 15px">নেট নেই। লিখতে থাকুন, নেট এলে সবার কাছে চলে যাবে।</p>
` : null}

<main ref=${v.scroller} style="flex: 1 1 0; min-height: 0; overflow-y: auto; padding: 0 20px 28px">

${v.isHome ? html`
<div style="display: flex; flex-direction: column; gap: 24px">
<section style="background: #0B5A3C; color: #FFFFFF; border-radius: 16px; padding: 6px">
<div style="border: 2px solid #FFFFFF; border-radius: 11px; padding: 14px 16px 12px; display: flex; flex-direction: column; gap: 10px">
<div>
<p style="font-size: 16px; font-weight: 500">মোট খরচ</p>
<p style="font-size: 48px; font-weight: 800; line-height: 1.1">${v.total}</p>
</div>
<div style="display: flex; flex-direction: column; gap: 4px; border-top: 2px solid #FFFFFF; padding-top: 10px">
<p style="font-size: 16px; font-weight: 500">${v.headLine}</p>
${v.same ? html`
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 19px; font-weight: 700">
<p>${v.adultLabel} ${v.perAdult}</p>
${v.hasKids ? html`<p>বাচ্চা ${v.perKid}</p>` : null}
</div>
` : null}
${v.mixed ? html`
<p style="font-size: 16px; font-weight: 600">কিছু খরচে সবাই নেই, তাই জনপ্রতি পরিবার ভেদে আলাদা। “হিসাব” পাতায় দেখুন।</p>
` : null}
</div>
</div>
</section>

${v.isSample ? html`
<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #FFF3CC; border-radius: 12px; padding: 10px 10px 10px 14px">
<p style="font-size: 15px">এগুলো নমুনা হিসাব, দেখার জন্য।</p>
<button onClick=${v.clearSample} style="flex: none; min-height: 44px; padding: 0 14px; border: 0; border-radius: 10px; background: #14201A; color: #FFFFFF; font-size: 15px; font-weight: 600">মুছে শুরু করুন</button>
</div>
` : null}

${v.noFamilies ? html`
<div style="display: flex; flex-direction: column; gap: 14px; background: #FFFFFF; border-radius: 14px; padding: 20px">
<h2 style="font-size: 20px; font-weight: 700">আগে পরিবারগুলো যোগ করুন</h2>
<p>কোন পরিবার থেকে কতজন যাচ্ছেন লিখলে জনপ্রতি খরচ নিজে থেকেই বের হবে।</p>
<button onClick=${v.goPeople} style="min-height: 48px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 17px; font-weight: 600">পরিবার যোগ করুন</button>
</div>
` : null}

${v.hasExpenses ? html`
<section style="display: flex; flex-direction: column; gap: 10px">
<h2 style="font-size: 19px; font-weight: 700">কোন খাতে কত</h2>
<div style="display: flex; flex-direction: column; background: #FFFFFF; border-radius: 14px; padding: 6px 8px">
${v.catRows.map((c) => html`
<button onClick=${c.pick} aria-pressed=${c.on} style="display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; column-gap: 12px; align-items: center; min-height: 48px; padding: 6px 8px; border: 0; border-radius: 10px; background: ${c.bg}; text-align: left; font-size: 16px">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B5A3C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${c.icon}></path></svg>
<span style="display: flex; flex-direction: column; gap: 4px">
<span style="font-weight: 500">${c.name}</span>
<span style="display: block; height: 5px; border-radius: 3px; background: #E3E8E5"><span style="display: block; height: 5px; border-radius: 3px; background: #0B5A3C; width: ${c.pct}"></span></span>
</span>
<span style="font-weight: 700">${c.amt}</span>
</button>
`)}
</div>
</section>

<section style="display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; justify-content: space-between; min-height: 44px">
<h2 style="font-size: 19px; font-weight: 700">${v.listTitle}</h2>
${v.filtered ? html`
<button onClick=${v.clearFilter} style="min-height: 44px; padding: 0 12px; border: 0; background: none; color: #0B5A3C; font-size: 15px; font-weight: 600; text-decoration: underline">সব দেখুন</button>
` : null}
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
${v.expenses.map((e) => html`
<button onClick=${e.open} style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; min-height: 64px; border: 0; border-radius: 14px; background: #FFFFFF; text-align: left; font-size: 16px">
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column">
<span style="font-weight: 600; overflow-wrap: anywhere">${e.title}</span>
<span style="font-size: 14px; color: #55635C">${e.sub}</span>
</span>
${e.photo ? html`
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#55635C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="রিসিপ্ট আছে"><path d="M5 3v18l2.5-1.7L10 21l2-1.7L14 21l2.500-1.700L19 21V3zM9 8h6M9 12h6"></path></svg>
` : null}
<span style="font-size: 18px; font-weight: 700">${e.amt}</span>
</button>
`)}
</div>
</section>
` : null}

${v.readyEmpty ? html`
<p style="background: #FFFFFF; border-radius: 14px; padding: 20px">এখনো কোনো খরচ লেখা হয়নি। কেউ কিছু কিনলে নিচের “খরচ লিখুন” চাপুন।</p>
` : null}
</div>
` : null}

${v.isAdd ? html`
<div style="display: flex; flex-direction: column; gap: 20px">
<h2 style="font-size: 24px; font-weight: 700">${v.formTitle}</h2>
${v.noMembers ? html`
<div style="display: flex; flex-direction: column; gap: 14px; background: #FFFFFF; border-radius: 14px; padding: 20px">
<p>খরচ লেখার আগে অন্তত একজনের প্রোফাইল লাগবে, যাতে বোঝা যায় টাকাটা কে দিয়েছেন।</p>
<button onClick=${v.goPeople} style="min-height: 48px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 17px; font-weight: 600">প্রোফাইল খুলুন</button>
</div>
` : null}
${v.hasMembers ? html`
<div style="display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-direction: column; gap: 6px">
<label for="amt" style="font-weight: 600">কত ডলার</label>
<div style="display: flex; align-items: center; gap: 6px; background: #FFFFFF; border: 2px solid #0B5A3C; border-radius: 14px; padding: 4px 16px">
<span aria-hidden="true" style="font-size: 34px; font-weight: 700">$</span>
<input id="amt" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value=${v.f.amount} onInput=${v.setAmount} style="flex: 1 1 0; min-width: 0; width: 100%; height: 56px; border: 0; background: none; font-size: 34px; font-weight: 700; outline: none" />
</div>
</div>

<div style="display: flex; flex-direction: column; gap: 8px">
<p style="font-weight: 600">কোন খাতে</p>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${v.catPick.map((c) => html`
<button onClick=${c.pick} aria-pressed=${c.on} style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 72px; padding: 8px 4px; border: 1px solid ${c.line}; border-radius: 12px; background: ${c.bg}; color: ${c.fg}; font-size: 15px; font-weight: 600">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke=${c.fg} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${c.icon}></path></svg>
<span>${c.name}</span>
</button>
`)}
</div>
</div>

<div style="display: flex; flex-direction: column; gap: 8px">
<p style="font-weight: 600">টাকা কে দিয়েছেন</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${v.payers.map((p) => html`
<button onClick=${p.pick} aria-pressed=${p.on} style="min-height: 44px; padding: 0 16px; border: 1px solid ${p.line}; border-radius: 22px; background: ${p.bg}; color: ${p.fg}; font-size: 16px; font-weight: 600">${p.name}</button>
`)}
</div>
</div>

<div style="display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
<p style="font-weight: 600">এই খরচ কাদের জন্য</p>
<button onClick=${v.toggleAll} style="flex: none; min-height: 44px; padding: 0 14px; border: 0; border-radius: 10px; background: #14201A; color: #FFFFFF; font-size: 15px; font-weight: 600">${v.allLabel}</button>
</div>
<div style="display: flex; flex-direction: column; background: #FFFFFF; border-radius: 14px; padding: 4px 8px">
${v.famPick.map((q) => html`
<button onClick=${q.pick} aria-pressed=${q.on} style="display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 6px 8px; border: 0; background: none; text-align: left; font-size: 16px">
<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><rect x="1" y="1" width="24" height="24" rx="7" fill=${q.box} stroke=${q.edge} stroke-width="2"></rect><path d="M7.500 13.500l3.700 3.700 7.300-8" stroke="#FFFFFF" stroke-width="2.600"></path></svg>
<span style="flex: 1 1 0; min-width: 0; font-weight: 600; overflow-wrap: anywhere">${q.name}</span>
<span style="flex: none; font-size: 15px; color: #55635C">${q.note}</span>
</button>
`)}
</div>
<p style="font-size: 15px; color: #55635C">${v.splitLine}</p>
</div>

<div style="display: flex; flex-direction: column; gap: 8px">
<p style="font-weight: 600">রিসিপ্টের ছবি</p>
${v.photoSrc ? html`
<div style="display: flex; align-items: center; gap: 14px; background: #FFFFFF; border-radius: 14px; padding: 12px">
<img src=${v.photoSrc} alt="যোগ করা রিসিপ্ট" style="width: 84px; height: 108px; object-fit: cover; border-radius: 8px; background: #E3E8E5" />
<button onClick=${v.dropPhoto} style="min-height: 44px; padding: 0 16px; border: 1px solid #C3CDC8; border-radius: 10px; background: #FFFFFF; font-size: 15px; font-weight: 600">ছবি বাদ দিন</button>
</div>
` : null}
${v.noPhoto ? html`
<label style="position: relative; display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 60px; border: 2px dashed #7D8C84; border-radius: 14px; cursor: pointer; font-weight: 600">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14201A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z"></path></svg>
<span>ছবি তুলুন বা বাছুন</span>
<input class="vh" type="file" accept="image/*" onChange=${v.pickPhoto} />
</label>
` : null}
<p style="font-size: 14px; color: #55635C">রিসিপ্টে কার্ডের নম্বর দেখা গেলে ছবি তোলার আগে ঢেকে নিন।</p>
</div>

<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<div style="display: flex; flex-direction: column; gap: 6px">
<label for="note" style="font-weight: 600">কোথায় বা কী</label>
<input id="note" type="text" maxlength="60" placeholder="যেমন Walmart" value=${v.f.note} onInput=${v.setNote} style="box-sizing: border-box; width: 100%; height: 48px; padding: 0 12px; border: 1px solid #7D8C84; border-radius: 12px; background: #FFFFFF; font-size: 16px" />
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<label for="dt" style="font-weight: 600">তারিখ</label>
<input id="dt" type="date" value=${v.f.date} onChange=${v.setDate} style="box-sizing: border-box; width: 100%; height: 48px; padding: 0 10px; border: 1px solid #7D8C84; border-radius: 12px; background: #FFFFFF; font-size: 16px" />
</div>
</div>

${v.error ? html`
<p role="alert" style="color: #A3420A; font-weight: 600">${v.error}</p>
` : null}
<div style="display: flex; gap: 10px">
<button onClick=${v.goHome} style="flex: 1 1 0; min-height: 52px; border: 1px solid #7D8C84; border-radius: 14px; background: none; font-size: 17px; font-weight: 600">বাতিল</button>
<button onClick=${v.save} style="flex: 2 1 0; min-height: 52px; border: 0; border-radius: 14px; background: #0B5A3C; color: #FFFFFF; font-size: 18px; font-weight: 700">সেভ করুন</button>
</div>
</div>
` : null}
</div>
` : null}

${v.isDetail ? html`
<div style="display: flex; flex-direction: column; gap: 16px">
<button onClick=${v.goHome} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: none; color: #0B5A3C; font-size: 16px; font-weight: 600; text-decoration: underline">সব খরচে ফিরুন</button>
<div>
<h2 style="font-size: 24px; font-weight: 700; overflow-wrap: anywhere">${v.d.title}</h2>
<p style="font-size: 44px; font-weight: 800; line-height: 1.2">${v.d.amt}</p>
<p style="color: #55635C">${v.d.sub}</p>
<p style="color: #55635C">${v.d.fam}</p>
<p style="margin-top: 8px; font-weight: 600">${v.d.forWhom}</p>
</div>
${v.d.photo ? html`
<img src=${v.d.photo} alt="রিসিপ্টের ছবি" style="width: 100%; border-radius: 14px; background: #FFFFFF" />
` : null}
${v.d.noPhoto ? html`
<p style="background: #FFFFFF; border-radius: 14px; padding: 16px">${v.d.photoNote}</p>
` : null}
<div style="display: flex; gap: 10px">
<button onClick=${v.d.del} style="flex: 1 1 0; min-height: 52px; border: 1px solid #A3420A; border-radius: 14px; background: none; color: #A3420A; font-size: 16px; font-weight: 600">${v.d.delLabel}</button>
<button onClick=${v.d.edit} style="flex: 1 1 0; min-height: 52px; border: 0; border-radius: 14px; background: #0B5A3C; color: #FFFFFF; font-size: 17px; font-weight: 700">বদলান</button>
</div>
</div>
` : null}

${v.isSettle ? html`
<div style="display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 4px">
<h2 style="font-size: 24px; font-weight: 700">কার কাছে কত পাওনা</h2>
<p style="color: #55635C">মোট খরচ ${v.total}, ${v.headLine}</p>
</div>

<section style="display: flex; flex-direction: column; gap: 8px">
${v.moves.map((m) => html`
<div style="background: #0B5A3C; color: #FFFFFF; border-radius: 14px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px">
<p style="font-size: 17px; font-weight: 500; min-width: 0; overflow-wrap: anywhere">${m.from} দেবে<br />পাবে ${m.to}</p>
<p style="font-size: 26px; font-weight: 800">${m.amt}</p>
</div>
`)}
${v.noMoves ? html`
<p style="background: #FFFFFF; border-radius: 14px; padding: 16px">${v.noMovesText}</p>
` : null}
</section>

<section style="display: flex; flex-direction: column; gap: 10px">
<h3 style="font-size: 19px; font-weight: 700">পরিবার অনুযায়ী</h3>
${v.famRows.map((r) => html`
<div style="background: #FFFFFF; border-radius: 14px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px">
<p style="font-size: 18px; font-weight: 700; min-width: 0; overflow-wrap: anywhere">${r.name}</p>
<p style="flex: none; font-size: 18px; font-weight: 700; color: ${r.color}">${r.verdict}</p>
</div>
<div style="display: flex; justify-content: space-between; gap: 12px"><span>খরচ করেছে</span><span style="font-weight: 600">${r.paid}</span></div>
<div style="display: flex; justify-content: space-between; gap: 12px"><span>ভাগে পড়েছে (${r.heads})</span><span style="font-weight: 600">${r.share}</span></div>
</div>
`)}
</section>

${v.hasExpenses ? html`
<section style="display: flex; flex-direction: column; gap: 10px">
<h3 style="font-size: 19px; font-weight: 700">জনপ্রতি কোন খাতে কত</h3>
${v.mixed ? html`
<div style="display: flex; flex-direction: column; gap: 8px">
<p style="color: #55635C">যে পরিবার যে খরচে ছিল, শুধু সেগুলোর হিসাব। পরিবার বাছুন।</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${v.famTabs.map((q) => html`
<button onClick=${q.pick} aria-pressed=${q.on} style="min-height: 44px; padding: 0 16px; border: 1px solid ${q.line}; border-radius: 22px; background: ${q.bg}; color: ${q.fg}; font-size: 16px; font-weight: 600">${q.name}</button>
`)}
</div>
</div>
` : null}
<table class="share">
<thead><tr><th scope="col" style="width: 34%">খাত</th><th scope="col" style="width: 22%">মোট</th><th scope="col" style="width: 22%">বড়</th><th scope="col" style="width: 22%">বাচ্চা</th></tr></thead>
<tbody>
${v.perCat.map((c) => html`
<tr><th scope="row">${c.name}</th><td>${c.total}</td><td>${c.adult}</td><td>${c.kid}</td></tr>
`)}
</tbody>
<tfoot><tr><th scope="row">মোট</th><td>${v.famTotal}</td><td>${v.perAdult}</td><td>${v.perKid}</td></tr></tfoot>
</table>
</section>
` : null}
</div>
` : null}

${v.isPeople ? html`
<div style="display: flex; flex-direction: column; gap: 20px">
${v.isCloud ? html`
<section style="background: #FFFFFF; border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 10px">
<h2 style="font-size: 19px; font-weight: 700">সবাইকে এই খাতায় আনুন</h2>
<p>লিংকটা পরিবারের গ্রুপে পাঠান। যার কাছে লিংক থাকবে সে-ই দেখতে ও লিখতে পারবে, তাই বাইরে দেবেন না।</p>
<button onClick=${v.share} style="min-height: 48px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 17px; font-weight: 700">লিংক পাঠান</button>
<button onClick=${v.leave} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: none; color: #0B5A3C; font-size: 15px; font-weight: 600; text-decoration: underline">অন্য খাতা খুলুন</button>
</section>
` : null}
<div style="display: flex; flex-direction: column; gap: 6px">
<label for="trip" style="font-weight: 600">ট্রিপের নাম</label>
<input id="trip" type="text" maxlength="40" placeholder="যেমন Yellowstone, ডিসেম্বর" value=${v.tripRaw} onInput=${v.setTrip} onBlur=${v.saveTrip} style="box-sizing: border-box; width: 100%; height: 48px; padding: 0 14px; border: 1px solid #7D8C84; border-radius: 12px; background: #FFFFFF; font-size: 17px" />
</div>
<div style="display: flex; flex-direction: column; gap: 2px">
<h2 style="font-size: 24px; font-weight: 700">পরিবার ও প্রোফাইল</h2>
<p style="color: #55635C">এই ফোনটা যার, তার নামে চাপুন।</p>
</div>

${v.families.map((fa) => html`
<section style="background: #FFFFFF; border-radius: 14px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
<h3 style="font-size: 18px; font-weight: 700; overflow-wrap: anywhere">${fa.name}</h3>
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px">
${fa.counts.map((n) => html`
<div style="display: flex; align-items: center; gap: 2px">
<button onClick=${n.minus} aria-label=${n.less} style="width: 44px; height: 44px; border: 1px solid #C3CDC8; border-radius: 12px; background: #FFFFFF; font-size: 24px; line-height: 1">−</button>
<span aria-live="polite" style="min-width: 58px; text-align: center; font-size: 16px; font-weight: 700">${n.text}</span>
<button onClick=${n.plus} aria-label=${n.more} style="width: 44px; height: 44px; border: 1px solid #C3CDC8; border-radius: 12px; background: #FFFFFF; font-size: 24px; line-height: 1">+</button>
</div>
`)}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${fa.members.map((p) => html`
<button onClick=${p.pick} aria-pressed=${p.on} style="min-height: 44px; padding: 0 16px; border: 1px solid ${p.line}; border-radius: 22px; background: ${p.bg}; color: ${p.fg}; font-size: 16px; font-weight: 600">${p.name}</button>
`)}
</div>
<div style="display: flex; gap: 8px">
<input type="text" maxlength="24" aria-label="নতুন প্রোফাইলের নাম" placeholder="নতুন প্রোফাইলের নাম" value=${fa.draft} onInput=${fa.setDraft} style="flex: 1 1 0; min-width: 0; height: 44px; box-sizing: border-box; padding: 0 12px; border: 1px solid #7D8C84; border-radius: 10px; background: #FFFFFF; font-size: 16px" />
<button onClick=${fa.addMember} style="flex: none; min-height: 44px; padding: 0 16px; border: 0; border-radius: 10px; background: #14201A; color: #FFFFFF; font-size: 15px; font-weight: 600">খুলুন</button>
</div>
${fa.justAdded ? html`
<div style="display: flex; flex-direction: column; gap: 10px; background: #FFF3CC; border-radius: 12px; padding: 12px 14px">
<p style="font-size: 15px">আগে লেখা খরচগুলোতে এই পরিবারকে ধরা হয়নি। এরপরের খরচগুলোতে থাকবে।</p>
<button onClick=${fa.joinAll} style="min-height: 44px; padding: 0 14px; border: 0; border-radius: 10px; background: #14201A; color: #FFFFFF; font-size: 15px; font-weight: 600">শুরু থেকেই ছিল, সব খরচে ধরুন</button>
</div>
` : null}
<div style="display: flex; flex-direction: column; gap: 2px">
${fa.left ? html`
<p style="font-size: 15px; font-weight: 600; color: #A3420A">চলে গেছে। নতুন খরচে নিজে থেকে ধরা হবে না।</p>
` : null}
<button onClick=${fa.toggleLeft} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: none; color: #0B5A3C; font-size: 15px; font-weight: 600; text-decoration: underline">${fa.leftLabel}</button>
</div>
${fa.canDelete ? html`
<button onClick=${fa.del} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: none; color: #A3420A; font-size: 15px; font-weight: 600; text-decoration: underline">${fa.delLabel}</button>
` : null}
</section>
`)}

<section style="display: flex; flex-direction: column; gap: 8px">
<label for="nf" style="font-weight: 600">আরেকটা পরিবার যোগ করুন</label>
<div style="display: flex; gap: 8px">
<input id="nf" type="text" maxlength="30" placeholder="পরিবারের নাম" value=${v.newFam} onInput=${v.setNewFam} style="flex: 1 1 0; min-width: 0; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid #7D8C84; border-radius: 12px; background: #FFFFFF; font-size: 16px" />
<button onClick=${v.addFam} style="flex: none; min-height: 48px; padding: 0 20px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 16px; font-weight: 700">যোগ</button>
</div>
</section>

<section style="display: flex; flex-direction: column; gap: 10px">
<div>
<h2 style="font-size: 19px; font-weight: 700">বাচ্চাদের ভাগ কত</h2>
<p style="color: #55635C">বড়দের একজনের তুলনায়। বদলালে পুরো হিসাব আবার হবে।</p>
</div>
<div style="background: #FFFFFF; border-radius: 14px; padding: 6px 12px 6px 16px">
${v.kidRows.map((k) => html`
<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 56px">
<span style="font-weight: 500">${k.name}</span>
<div role="group" aria-label=${k.name} style="flex: none; display: flex; gap: 4px">
${k.opts.map((o) => html`
<button onClick=${o.pick} aria-pressed=${o.on} style="min-width: 54px; min-height: 44px; padding: 0 8px; border: 1px solid ${o.line}; border-radius: 10px; background: ${o.bg}; color: ${o.fg}; font-size: 15px; font-weight: 600">${o.name}</button>
`)}
</div>
</div>
`)}
</div>
</section>
</div>
` : null}
</main>

${v.toast ? html`
<p role="status" style="position: absolute; left: 20px; right: 20px; bottom: 92px; background: #14201A; color: #FFFFFF; border-radius: 12px; padding: 12px 16px; font-size: 15px">${v.toast}</p>
` : null}

<nav aria-label="প্রধান মেনু" style="flex: none; display: grid; grid-template-columns: 1fr 1fr 1fr 1.6fr; gap: 6px; align-items: center; padding: 10px 14px 14px; background: #FFFFFF; border-top: 1px solid #D5DCD8">
${v.tabs.map((t) => html`
<button onClick=${t.go} aria-current=${t.cur} style="min-height: 52px; padding: 0 4px; border: 0; border-radius: 12px; background: ${t.bg}; color: ${t.fg}; font-size: 16px; font-weight: 700">${t.name}</button>
`)}
<button onClick=${v.startAdd} style="min-height: 52px; padding: 0 8px; border: 0; border-radius: 12px; background: #FFC629; color: #14201A; font-size: 17px; font-weight: 700">খরচ লিখুন</button>
</nav>
</div>
`;

const KEY = 'kherokhata-v1';
const CATS = [
  { id: 'food', name: 'খাবার', kid: 0.5, icon: 'M7 3v7a2.500 2.500 0 0 1-5 0V3M4.500 12.500V21M4.500 3v6M17 3c-2.500 1-4 4-4 7.500 0 1.500 1 2.500 2.500 2.500H17zM17 13v8' },
  { id: 'gas', name: 'গাড়ির গ্যাস', kid: 1, icon: 'M4 21V4.500h9V21M3 21h11M6.500 8h4v3.500h-4zM13 12h2.500a1.500 1.500 0 0 1 1.500 1.500V17a1.750 1.750 0 0 0 3.500 0V9L17 5.500' },
  { id: 'grocery', name: 'বাজার', kid: 0.5, icon: 'M2 4h3l2.500 11h10.500l2.500-8H6M9 20.500a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20.500a1 1 0 1 0 0-2 1 1 0 0 0 0 2z' },
  { id: 'entry', name: 'এন্ট্রি ফি', kid: 1, icon: 'M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM14 7v2M14 11v2M14 15v2' },
  { id: 'stay', name: 'থাকা', kid: 0.5, icon: 'M3 5v15M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z' },
  { id: 'other', name: 'অন্যান্য', kid: 1, icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 16.500h7M16.500 13v7' }
];
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const iso = (back) => { const d = new Date(); d.setDate(d.getDate() - (back || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const nice = (s) => { const p = String(s || '').split('-'); return p.length === 3 ? Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] : ''; };
const money = (c) => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const latin = (s) => String(s).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const toCents = (s) => { const t = latin(s).replace(/[$,\s]/g, ''); return /^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(t) ? Math.round(parseFloat(t) * 100) : 0; };
const people = (a, k) => a + ' বড়' + (k ? ', ' + k + ' বাচ্চা' : '');
const sample = () => ({
  sample: true, name: 'আমাদের ট্রিপ', kids: {}, photos: {},
  families: [{ id: 'f1', name: 'রহমান পরিবার', adults: 2, kids: 2 }, { id: 'f2', name: 'হাসান পরিবার', adults: 2, kids: 1 }, { id: 'f3', name: 'চৌধুরী পরিবার', adults: 3, kids: 2 }],
  members: [{ id: 'm1', fam: 'f1', name: 'রফিক' }, { id: 'm2', fam: 'f1', name: 'নাদিয়া' }, { id: 'm3', fam: 'f2', name: 'তানভীর' }, { id: 'm4', fam: 'f3', name: 'সাদিয়া' }, { id: 'm5', fam: 'f3', name: 'মামুন' }],
  expenses: [
    { id: 'e1', cents: 4860, cat: 'gas', by: 'm5', date: iso(1), note: 'Maverik', at: 1 },
    { id: 'e2', cents: 13875, cat: 'grocery', by: 'm1', date: iso(1), note: 'Walmart', at: 2 },
    { id: 'e3', cents: 5225, cat: 'gas', by: 'm1', date: iso(1), note: 'Shell', at: 3 },
    { id: 'e4', cents: 9640, cat: 'food', by: 'm3', date: iso(0), note: 'দুপুরের খাবার', fams: ['f1', 'f2'], at: 4 },
    { id: 'e5', cents: 7000, cat: 'entry', by: 'm4', date: iso(0), note: 'পার্কের টিকিট', at: 5 }
  ]
});
const blank = () => ({ sample: false, name: '', kids: {}, photos: {}, families: [], members: [], expenses: [] });
const catOf = (id) => CATS.find((c) => c.id === id) || CATS[5];
const kidPart = (data, id) => { const v = (data.kids || {})[id]; return typeof v === 'number' ? v : catOf(id).kid; };

// Families an expense is for. Expenses written before this choice existed have no list and count for everyone.
const famsOf = (data, e) => {
  const inside = e.fams ? data.families.filter((f) => e.fams.includes(f.id)) : [];
  return inside.length ? inside : data.families;
};

// Each expense is split among its own families: an adult is 1 share, a child is 1, 0.5 or 0 of a share.
function settle(data) {
  const adults = data.families.reduce((a, f) => a + f.adults, 0);
  const kids = data.families.reduce((a, f) => a + f.kids, 0);
  const famOf = {}, acc = {}, catSum = {};
  data.members.forEach((m) => { famOf[m.id] = m.fam; });
  data.families.forEach((f) => { acc[f.id] = { paid: 0, exact: 0, cats: {} }; });
  let total = 0, same = true;
  data.expenses.forEach((e) => {
    const c = catOf(e.cat).id, part = kidPart(data, c), inside = famsOf(data, e);
    total += e.cents;
    catSum[c] = (catSum[c] || 0) + e.cents;
    if (acc[famOf[e.by]]) acc[famOf[e.by]].paid += e.cents;
    if (inside.length < data.families.length) same = false;
    const shares = inside.reduce((a, f) => a + f.adults + f.kids * part, 0);
    inside.forEach((f) => {
      const adult = shares ? e.cents / shares : 0, x = acc[f.id];
      const y = x.cats[c] || (x.cats[c] = { sum: 0, adult: 0, kid: 0 });
      y.sum += e.cents; y.adult += adult; y.kid += adult * part;
      x.exact += adult * (f.adults + f.kids * part);
    });
  });
  const cats = CATS.map((c) => ({ c, sum: catSum[c.id] || 0 })).filter((x) => x.sum > 0);
  // what one adult and one child of a family owe, by category
  const headOf = (id) => {
    const list = CATS.filter((c) => acc[id] && acc[id].cats[c.id]).map((c) => Object.assign({ c }, acc[id].cats[c.id])).sort((a, b) => b.sum - a.sum);
    const add = (k) => list.reduce((a, x) => a + x[k], 0);
    return { list, sum: add('sum'), adult: add('adult'), kid: add('kid') };
  };
  const rows = data.families.map((f) => {
    const { paid, exact } = acc[f.id], share = Math.floor(exact + 1e-6);
    return { f, paid, share, frac: exact - share };
  });
  // spread the leftover cents so the shares add up to the exact total
  let left = adults ? total - rows.reduce((a, r) => a + r.share, 0) : 0;
  rows.slice().sort((a, b) => b.frac - a.frac).forEach((r) => { if (left > 0) { r.share += 1; left -= 1; } });
  rows.forEach((r) => { r.bal = adults ? r.paid - r.share : 0; });
  const owe = rows.filter((r) => r.bal < 0).map((r) => ({ n: r.f.name, v: -r.bal })).sort((a, b) => b.v - a.v);
  const get = rows.filter((r) => r.bal > 0).map((r) => ({ n: r.f.name, v: r.bal })).sort((a, b) => b.v - a.v);
  const moves = [];
  let i = 0, j = 0;
  while (i < owe.length && j < get.length) {
    const v = Math.min(owe[i].v, get[j].v);
    moves.push({ from: owe[i].n, to: get[j].n, amt: money(v) });
    owe[i].v -= v; get[j].v -= v;
    if (!owe[i].v) i += 1;
    if (!get[j].v) j += 1;
  }
  return { total, adults, kids, cats, same, headOf, rows, moves };
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.main = null;
    this.setMain = (el) => { this.main = el; };
    const live = props && props.live;
    this.state = { data: live ? null : sample(), me: live ? live.me : 'm1', view: null, filter: '', openId: '', confirm: '', error: '', toast: '', newFam: '', drafts: {}, nameDraft: null, editId: '', form: null, added: '', famTab: '' };
  }
  // props.live is the shared (Firebase) book; without it everything stays in this browser
  book() { return this.props.live ? this.props.live.data : this.state.data; }
  stores() { return !this.props.live && (!this.props.screen || this.props.screen === 'home'); }
  emptyForm() {
    const data = this.book(), me = data.members.find((m) => m.id === this.state.me);
    return { amount: '', cat: 'food', by: me ? me.id : '', date: iso(0), note: '', photo: '', newPhoto: false, fams: this.present() };
  }
  // families still on the trip: the starting choice for a new expense
  present() {
    const all = this.book().families, here = all.filter((f) => !f.left);
    return (here.length ? here : all).map((f) => f.id);
  }
  componentDidMount() {
    if (!this.stores()) return;
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) { const x = JSON.parse(raw); this.setState({ data: x.data, me: x.me }); }
    } catch (err) { /* storage is blocked here: the app still works until it is closed */ }
  }
  componentWillUnmount() { clearTimeout(this.timer); }
  keep(data, me) {
    if (!this.stores()) return;
    try { window.localStorage.setItem(KEY, JSON.stringify({ data, me })); }
    catch (err) { if (err && err.name === 'QuotaExceededError') this.say('এই ফোনে জায়গা শেষ। পেজ বন্ধ করলে শেষ ছবিটা নাও থাকতে পারে।'); }
  }
  setMe(id) {
    this.setState({ me: id });
    if (this.props.live) this.props.live.setMe(id); else this.keep(this.state.data, id);
  }
  // ops: [collection, id, document or null to delete]; 'trip' holds the name and the children's shares
  write(ops) {
    if (this.props.live) return this.props.live.write(ops, () => this.say('সেভ হয়নি। নেট আছে কিনা দেখে আবার চেষ্টা করুন।'));
    const data = Object.assign({}, this.state.data);
    ops.forEach(([where, id, doc]) => {
      if (where === 'trip') Object.assign(data, doc);
      else if (where === 'photos') { data.photos = Object.assign({}, data.photos); if (doc) data.photos[id] = doc.src; else delete data.photos[id]; }
      else {
        const list = data[where], has = list.some((x) => x.id === id), item = doc && Object.assign({ id }, doc);
        data[where] = !doc ? list.filter((x) => x.id !== id) : has ? list.map((x) => (x.id === id ? item : x)) : list.concat(item);
      }
    });
    this.setState({ data });
    this.keep(data, this.state.me);
  }
  photoOf(id) { return ((this.props.live ? this.props.live.photos : this.state.data.photos) || {})[id] || ''; }
  say(text) {
    clearTimeout(this.timer);
    this.setState({ toast: text });
    this.timer = setTimeout(() => this.setState({ toast: '' }), 3500);
  }
  go(view, extra) {
    this.setState(Object.assign({ view, confirm: '', error: '' }, extra || {}));
    if (this.main) this.main.scrollTop = 0;
  }
  setForm(patch) { this.setState((s) => ({ form: Object.assign({}, s.form || this.emptyForm(), patch), error: '' })); }
  readPhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const bad = () => this.say('ছবিটা খোলা গেল না। JPG বা PNG ছবি দিয়ে দেখুন।');
    const reader = new FileReader();
    reader.onerror = bad;
    reader.onload = () => {
      const img = new Image();
      img.onerror = bad;
      img.onload = () => {
        // one record can hold 1 MB, so shrink until the picture is well under it
        let side = 1400, q = 0.7, src = '';
        do {
          const k = Math.min(1, side / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
          const g = c.getContext('2d');
          g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height);
          g.drawImage(img, 0, 0, c.width, c.height);
          src = c.toDataURL('image/jpeg', q);
          side *= 0.8; q = Math.max(0.5, q - 0.05);
        } while (src.length > 450000 && side > 300);
        this.setForm({ photo: src, newPhoto: true });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  save() {
    const data = this.book(), { editId } = this.state, form = this.state.form || this.emptyForm();
    const cents = toCents(form.amount);
    if (!cents) return this.setState({ error: 'কত ডলার খরচ হয়েছে লিখুন, যেমন 45.20' });
    if (!form.by) return this.setState({ error: 'টাকা কে দিয়েছেন বাছুন' });
    const fams = data.families.filter((f) => form.fams.includes(f.id)).map((f) => f.id);
    if (!fams.length) return this.setState({ error: 'এই খরচ কাদের জন্য, অন্তত একটা পরিবার বাছুন' });
    const old = data.expenses.find((e) => e.id === editId);
    const id = editId || uid();
    const ops = [['expenses', id, { cents, cat: form.cat, by: form.by, fams, date: form.date || iso(0), note: form.note.trim(), at: (old && old.at) || Date.now(), hasPhoto: form.newPhoto ? !!form.photo : !!(old && old.hasPhoto) }]];
    if (form.newPhoto && (form.photo || (old && old.hasPhoto))) ops.push(['photos', id, form.photo ? { src: form.photo } : null]);
    this.go('home', { filter: '', editId: '', form: null });
    this.say(money(cents) + ' লেখা হয়েছে');
    this.write(ops);
  }
  renderVals() {
    const s = this.state, data = this.book(), live = this.props.live, view = s.view || this.props.screen || 'home';
    const sum = settle(data), form = s.form || this.emptyForm();
    const who = (id) => data.members.find((m) => m.id === id) || { name: '', fam: '' };
    const famName = (id) => (data.families.find((f) => f.id === id) || { name: '' }).name;
    const chip = (on) => ({ on, bg: on ? '#0B5A3C' : '#FFFFFF', fg: on ? '#FFFFFF' : '#14201A', line: on ? '#0B5A3C' : '#C3CDC8' });
    const byCat = sum.cats.slice().sort((a, b) => b.sum - a.sum);
    const filter = byCat.some((x) => x.c.id === s.filter) ? s.filter : '';
    const list = data.expenses.filter((e) => !filter || e.cat === filter).slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.at - a.at));
    const cur = data.expenses.find((e) => e.id === s.openId), curPhoto = cur ? this.photoOf(cur.id) : '';
    const me = data.members.find((m) => m.id === s.me);
    const names = (l) => l.map((f) => f.name).join(', ');
    const forWhom = (e) => {
      const inside = famsOf(data, e), out = data.families.filter((f) => !inside.includes(f));
      return !out.length ? '' : out.length < inside.length ? names(out) + ' বাদে' : 'শুধু ' + names(inside);
    };
    const picked = data.families.filter((f) => form.fams.includes(f.id)), allIn = picked.length === data.families.length;
    const part = kidPart(data, form.cat), units = picked.reduce((a, f) => a + f.adults + f.kids * part, 0), typed = toCents(form.amount);
    const nA = picked.reduce((a, f) => a + f.adults, 0), nK = picked.reduce((a, f) => a + f.kids, 0);
    const tab = data.families.find((f) => f.id === s.famTab) || data.families.find((f) => me && f.id === me.fam) || data.families[0] || { id: '' };
    const head = sum.headOf(tab.id);
    const strip = (x) => { const y = Object.assign({}, x); delete y.id; return y; };
    const count = (f, key, word, min) => ({
      text: f[key] + ' ' + word, less: word + ' একজন কমান', more: word + ' একজন বাড়ান',
      minus: () => { if (f[key] > min) this.write([['families', f.id, Object.assign(strip(f), { [key]: f[key] - 1 })]]); },
      plus: () => { if (f[key] < 30) this.write([['families', f.id, Object.assign(strip(f), { [key]: f[key] + 1 })]]); }
    });
    return {
      scroller: this.setMain, isCloud: !!live, offline: !!(live && live.offline),
      share: () => live.share((t) => this.say(t)), leave: () => live.leave(),
      trip: data.name, tripRaw: s.nameDraft === null ? data.name : s.nameDraft,
      setTrip: (e) => this.setState({ nameDraft: e.target.value }),
      saveTrip: () => { if (s.nameDraft !== null) { this.write([['trip', '', { name: s.nameDraft.trim() }]]); this.setState({ nameDraft: null }); } },
      meLabel: me ? 'আমি ' + me.name : 'আপনি কে?',
      isHome: view === 'home' || (view === 'detail' && !cur), isAdd: view === 'add', isSettle: view === 'settle', isPeople: view === 'people', isDetail: view === 'detail' && !!cur,
      goHome: () => this.go('home', { editId: '', form: null }), goPeople: () => this.go('people'),
      startAdd: () => this.go('add', { editId: '', form: null }),
      tabs: [['home', 'খরচ'], ['settle', 'হিসাব'], ['people', 'পরিবার']].map(([id, name]) => {
        const on = view === id || (id === 'home' && view === 'detail');
        return { name, go: () => this.go(id), cur: on ? 'page' : undefined, bg: on ? '#DDEBE4' : '#FFFFFF', fg: on ? '#0B5A3C' : '#45524B' };
      }),
      total: money(sum.total), headLine: data.families.length + ' পরিবার, ' + people(sum.adults, sum.kids),
      hasKids: sum.kids > 0, adultLabel: sum.kids > 0 ? 'বড় জনপ্রতি' : 'জনপ্রতি', perAdult: money(head.adult), perKid: money(head.kid), famTotal: money(head.sum),
      same: sum.same, mixed: !sum.same,
      famTabs: data.families.map((f) => Object.assign({ name: f.name, pick: () => this.setState({ famTab: f.id }) }, chip(f.id === tab.id))),
      isSample: !!data.sample, clearSample: () => { const b = blank(); this.setState({ data: b, me: '' }); this.keep(b, ''); this.go('people', { filter: '', form: null }); },
      noFamilies: !data.families.length, hasExpenses: data.expenses.length > 0, readyEmpty: data.families.length > 0 && !data.expenses.length,
      catRows: byCat.map(({ c, sum: v }) => ({ name: c.name, icon: c.icon, amt: money(v), pct: Math.round(v / sum.total * 100) + '%', on: filter === c.id, bg: filter === c.id ? '#DDEBE4' : '#FFFFFF', pick: () => this.setState({ filter: filter === c.id ? '' : c.id }) })),
      perCat: head.list.map((x) => ({ name: x.c.name, total: money(x.sum), adult: money(x.adult), kid: money(x.kid) })),
      listTitle: filter ? catOf(filter).name + ' খাতের খরচ' : 'সব খরচ', filtered: !!filter, clearFilter: () => this.setState({ filter: '' }),
      expenses: list.map((e) => ({ title: e.note || catOf(e.cat).name, sub: who(e.by).name + ', ' + nice(e.date) + (e.note ? ', ' + catOf(e.cat).name : '') + (forWhom(e) ? ', ' + forWhom(e) : ''), amt: money(e.cents), photo: !!e.hasPhoto, open: () => { if (live && e.hasPhoto) live.loadPhoto(e.id); this.go('detail', { openId: e.id }); } })),

      formTitle: s.editId ? 'খরচ বদলান' : 'নতুন খরচ',
      noMembers: !data.members.length, hasMembers: data.members.length > 0,
      f: form, photoSrc: form.newPhoto || !s.editId ? form.photo : this.photoOf(s.editId), noPhoto: !(form.newPhoto || !s.editId ? form.photo : this.photoOf(s.editId)), error: s.error,
      setAmount: (e) => this.setForm({ amount: e.target.value }), setNote: (e) => this.setForm({ note: e.target.value }), setDate: (e) => this.setForm({ date: e.target.value }),
      catPick: CATS.map((c) => Object.assign({ name: c.name, icon: c.icon, pick: () => this.setForm({ cat: c.id }) }, chip(form.cat === c.id))),
      payers: data.members.map((m) => Object.assign({ name: m.name, pick: () => this.setForm({ by: m.id }) }, chip(form.by === m.id))),
      famPick: data.families.map((f) => { const on = form.fams.includes(f.id); return { name: f.name, on, box: on ? '#0B5A3C' : '#FFFFFF', edge: on ? '#0B5A3C' : '#7D8C84', note: on ? people(f.adults, f.kids) : f.left ? 'চলে গেছে' : 'বাদ', pick: () => this.setForm({ fams: on ? form.fams.filter((x) => x !== f.id) : form.fams.concat(f.id) }) }; }),
      allLabel: allIn ? 'সবাইকে বাদ দিন' : 'সবাইকে ধরুন',
      toggleAll: () => this.setForm({ fams: allIn ? [] : data.families.map((f) => f.id) }),
      splitLine: !picked.length ? 'কাউকে ধরা হয়নি। যারা এই খরচে ছিল তাদের বাছুন।' : 'ভাগ হবে ' + people(nA, nK) + ' মিলে' + (typed && units ? ': ' + (nK ? 'বড় ' : 'জনপ্রতি ') + money(typed / units) + (nK ? ', বাচ্চা ' + money(typed / units * part) : '') : '') + '।',
      pickPhoto: (e) => this.readPhoto(e), dropPhoto: () => this.setForm({ photo: '', newPhoto: true }), save: () => this.save(),

      d: cur ? {
        title: cur.note || catOf(cur.cat).name, amt: money(cur.cents), sub: catOf(cur.cat).name + ', ' + nice(cur.date), fam: 'দিয়েছেন ' + who(cur.by).name + ' (' + famName(who(cur.by).fam) + ')',
        forWhom: 'যাদের খরচ: ' + (forWhom(cur) ? names(famsOf(data, cur)) : 'সবাই'),
        photo: curPhoto, noPhoto: !curPhoto,
        photoNote: cur.hasPhoto ? 'রিসিপ্টের ছবি আসছে। নেট না থাকলে পরে দেখা যাবে।' : 'এই খরচে রিসিপ্টের ছবি নেই। “বদলান” চেপে যোগ করতে পারেন।',
        edit: () => this.go('add', { editId: cur.id, form: { amount: (cur.cents / 100).toFixed(2), cat: cur.cat, by: cur.by, date: cur.date, note: cur.note, photo: '', newPhoto: false, fams: famsOf(data, cur).map((f) => f.id) } }),
        delLabel: s.confirm === cur.id ? 'সত্যিই মুছবেন?' : 'মুছুন',
        del: () => {
          if (s.confirm !== cur.id) return this.setState({ confirm: cur.id });
          this.go('home');
          this.write([['expenses', cur.id, null]].concat(cur.hasPhoto ? [['photos', cur.id, null]] : []));
          this.say('খরচটা মুছে গেছে');
        }
      } : {},

      moves: sum.moves, noMoves: !sum.moves.length, noMovesText: sum.total ? 'সবাই সমান, কারও কোনো পাওনা নেই।' : 'খরচ লেখা হলে এখানে দেখা যাবে কে কাকে কত দেবে।',
      famRows: sum.rows.map((r) => ({ name: r.f.name, heads: people(r.f.adults, r.f.kids), paid: money(r.paid), share: money(r.share), verdict: r.bal > 0 ? money(r.bal) + ' পাবে' : r.bal < 0 ? money(-r.bal) + ' দেবে' : 'সমান', color: r.bal < 0 ? '#A3420A' : '#0B5A3C' })),

      families: data.families.map((f) => {
        const mine = data.members.filter((m) => m.fam === f.id);
        const used = data.expenses.some((e) => mine.some((m) => m.id === e.by) || (e.fams && e.fams.includes(f.id)));
        return {
          name: f.name, counts: [count(f, 'adults', 'বড়', 1), count(f, 'kids', 'বাচ্চা', 0)],
          members: mine.map((m) => Object.assign({ name: m.name, pick: () => this.setMe(m.id) }, chip(m.id === s.me))),
          draft: s.drafts[f.id] || '', setDraft: (e) => { const v = e.target.value; this.setState((p) => ({ drafts: Object.assign({}, p.drafts, { [f.id]: v }) })); },
          addMember: () => {
            const name = (s.drafts[f.id] || '').trim();
            if (!name) return this.say('আগে নামটা লিখুন');
            const id = uid();
            this.setState({ drafts: Object.assign({}, s.drafts, { [f.id]: '' }) });
            this.write([['members', id, { fam: f.id, name, at: Date.now() }]]);
          },
          justAdded: s.added === f.id,
          joinAll: () => { this.setState({ added: '' }); this.write(data.expenses.map((e) => ['expenses', e.id, Object.assign(strip(e), { fams: famsOf(data, e).map((x) => x.id).filter((x) => x !== f.id).concat(f.id) })])); this.say('আগের সব খরচে ধরা হয়েছে'); },
          left: !!f.left, leftLabel: f.left ? 'আবার ট্রিপে ফিরেছে' : 'আগে চলে গেলে এখানে চাপুন',
          toggleLeft: () => this.write([['families', f.id, Object.assign(strip(f), { left: !f.left })]]),
          canDelete: !used, delLabel: s.confirm === f.id ? 'সত্যিই এই পরিবার মুছবেন?' : 'পরিবার মুছুন',
          del: () => {
            if (s.confirm !== f.id) return this.setState({ confirm: f.id });
            this.setState({ confirm: '' });
            this.write([['families', f.id, null]].concat(mine.map((m) => ['members', m.id, null])));
          }
        };
      }),
      newFam: s.newFam, setNewFam: (e) => this.setState({ newFam: e.target.value }),
      addFam: () => { const name = s.newFam.trim(); if (!name) return this.say('পরিবারের নাম লিখুন'); const id = uid(), before = data.families.map((f) => f.id);
        // someone joining later must not change what is already split: pin the old expenses to the families they had
        const pins = before.length ? data.expenses.filter((e) => !e.fams).map((e) => ['expenses', e.id, Object.assign(strip(e), { fams: before })]) : [];
        this.setState({ newFam: '', added: data.expenses.length ? id : '' });
        this.write([['families', id, { name, adults: 2, kids: 0, at: Date.now() }]].concat(pins)); },
      kidRows: CATS.map((c) => ({ name: c.name, opts: [['পুরো', 1], ['হাফ', 0.5], ['ফ্রি', 0]].map(([name, v]) => Object.assign({ name, pick: () => this.write([['trip', '', { kids: Object.assign({}, data.kids, { [c.id]: v }) }]]) }, chip(kidPart(data, c.id) === v))) })),
      toast: s.toast
    };
  }
}

// ---------- shared book (Cloud Firestore) ----------
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const CODE = /[a-z0-9]{24}/;
const LAST = 'kherokhata-last';
const remember = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { /* private mode */ } };
const recall = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), (b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
const cfg = window.FIREBASE_CONFIG || {};
const configured = !!cfg.projectId && !/^YOUR/i.test(cfg.projectId);

async function connect() {
  const [{ initializeApp }, fs] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-firestore.js')]);
  // the cache on the phone keeps the book usable without signal; writes go out when it returns
  const db = fs.initializeFirestore(initializeApp(cfg), { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) });
  return { fs, db };
}

const card = 'background: #FFFFFF; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 12px';
const field = 'box-sizing: border-box; width: 100%; height: 48px; padding: 0 14px; border: 1px solid #7D8C84; border-radius: 12px; background: #FFFFFF; font-size: 16px';
const Page = ({ children }) => html`
<main class="tk" style="min-height: 100dvh; box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 40px 20px; display: flex; flex-direction: column; gap: 20px; color: #14201A; font-family: 'Anek Bangla', 'Noto Sans Bengali', sans-serif; font-size: 16px; line-height: 1.4">
<div style="display: flex; align-items: center; gap: 14px"><img src="icon.png" alt="" width="56" height="56" style="border-radius: 12px" /><h1 style="font-size: 28px; font-weight: 800; line-height: 1.2">ভ্রমণের খেরোখাতা</h1></div>
${children}
</main>`;

class App extends Base {
  constructor() {
    super();
    this.state = { phase: 'loading', code: '', tripName: '', link: '', error: '', offline: !navigator.onLine, parts: {}, photos: {}, me: '' };
    this.stops = [];
  }
  componentDidMount() {
    addEventListener('online', () => this.setState({ offline: false }));
    addEventListener('offline', () => this.setState({ offline: true }));
    addEventListener('hashchange', () => { const c = (location.hash.match(CODE) || [''])[0]; if (c && c !== this.state.code) this.open(c); });
    if (!configured) return this.setState({ phase: 'setup' });
    const code = (location.hash.match(CODE) || recall(LAST).match(CODE) || [''])[0];
    connect().then((c) => { this.c = c; if (code) this.open(code); else this.setState({ phase: 'start' }); })
      .catch((err) => { console.error(err); this.setState({ phase: 'broken' }); });
  }
  open(code, fresh) {
    const { fs, db } = this.c, trip = fs.doc(db, 'trips', code);
    this.stops.forEach((f) => f());
    this.stops = [];
    if (fresh) fs.setDoc(trip, fresh).catch((err) => this.fail(err));
    remember(LAST, code);
    if (!location.hash.includes(code)) location.hash = 't=' + code;
    this.setState({ phase: 'loading', code, parts: {}, photos: {}, error: '', me: recall('kherokhata-me-' + code) });
    const got = (key, value) => { if (this.state.code === code) this.setState((s) => ({ parts: Object.assign({}, s.parts, { [key]: value }) })); };
    const bad = (err) => this.fail(err);
    this.stops.push(fs.onSnapshot(trip, { includeMetadataChanges: true }, (d) => {
      if (d.exists()) { got('trip', d.data()); this.setState({ phase: 'open' }); }
      else if (!d.metadata.fromCache) { this.leave(); this.setState({ error: 'এই লিংকের খাতা পাওয়া গেল না। লিংকটা পুরো কপি হয়েছে কিনা দেখুন।' }); }
    }, bad));
    ['families', 'members', 'expenses'].forEach((name) => {
      this.stops.push(fs.onSnapshot(fs.collection(trip, name), (q) => got(name, q.docs.map((d) => Object.assign({}, d.data(), { id: d.id })).sort((a, b) => (a.at || 0) - (b.at || 0))), bad));
    });
  }
  fail(err) { console.error(err); this.setState({ phase: 'broken' }); }
  leave() {
    this.stops.forEach((f) => f());
    this.stops = [];
    remember(LAST, '');
    history.replaceState(null, '', location.pathname + location.search);
    this.setState({ phase: 'start', code: '', link: '' });
  }
  write(ops, failed) {
    if (ops.length > 400) { this.write(ops.slice(0, 400), failed); return this.write(ops.slice(400), failed); }
    const { fs, db } = this.c, trip = fs.doc(db, 'trips', this.state.code), batch = fs.writeBatch(db);
    ops.forEach(([where, id, doc]) => {
      if (where === 'trip') return batch.update(trip, doc.kids ? { kids: doc.kids } : doc);
      const ref = fs.doc(trip, where, id);
      if (doc) batch.set(ref, doc); else batch.delete(ref);
      if (where === 'photos') this.setState((s) => ({ photos: Object.assign({}, s.photos, { [id]: doc ? doc.src : '' }) }));
    });
    // not awaited: without signal this only settles later, while the screen already shows the change
    batch.commit().catch((err) => { console.error(err); failed(); });
  }
  loadPhoto(id) {
    if (this.state.photos[id]) return;
    const { fs, db } = this.c, code = this.state.code;
    fs.getDoc(fs.doc(db, 'trips', code, 'photos', id)).then((d) => {
      if (d.exists() && this.state.code === code) this.setState((s) => ({ photos: Object.assign({}, s.photos, { [id]: d.data().src }) }));
    }).catch(() => { /* no signal and not on this phone yet */ });
  }
  async share(say) {
    const url = location.origin + location.pathname + '#t=' + this.state.code;
    try {
      if (navigator.share) return await navigator.share({ title: 'ভ্রমণের খেরোখাতা', url });
      await navigator.clipboard.writeText(url);
      say('লিংক কপি হয়েছে, গ্রুপে পেস্ট করুন');
    } catch (err) { if (!err || err.name !== 'AbortError') window.prompt('লিংকটা কপি করুন', url); }
  }
  render(_, s) {
    if (s.phase === 'open' && s.parts.families && s.parts.members && s.parts.expenses) {
      const live = {
        data: { name: s.parts.trip.name || '', kids: s.parts.trip.kids || {}, families: s.parts.families, members: s.parts.members, expenses: s.parts.expenses },
        photos: s.photos, me: s.me, offline: s.offline,
        setMe: (id) => { remember('kherokhata-me-' + s.code, id); this.setState({ me: id }); },
        write: (ops, failed) => this.write(ops, failed), loadPhoto: (id) => this.loadPhoto(id), share: (say) => this.share(say), leave: () => this.leave()
      };
      return html`<${Component} key=${s.code} live=${live} />`;
    }
    if (s.phase === 'setup') return html`<${Page}><div style=${card}><h2 style="font-size: 20px">Firebase এখনো যুক্ত হয়নি</h2><p>config.js ফাইলে আপনার Firebase প্রজেক্টের তথ্য বসান। ধাপগুলো README.md ফাইলে আছে।</p></div><//>`;
    if (s.phase === 'broken') return html`<${Page}><div style=${card}><h2 style="font-size: 20px">খাতার সাথে যোগাযোগ হচ্ছে না</h2><p>নেট আছে কিনা দেখে পেজটা আবার খুলুন। প্রথমবার সেটআপের সময় এটা দেখলে config.js আর Firestore-এর Rules মিলিয়ে দেখুন।</p><button onClick=${() => location.reload()} style="min-height: 48px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 17px; font-weight: 700">আবার চেষ্টা করুন</button></div><//>`;
    if (s.phase !== 'start') return html`<${Page}><p role="status">খাতা খোলা হচ্ছে…</p>${s.offline ? html`<p>এই খাতা এই ফোনে প্রথমবার খুলতে নেট লাগবে।</p>` : null}<//>`;
    const join = () => { const c = (s.link.trim().match(CODE) || [''])[0]; if (c) this.open(c); else this.setState({ error: 'লিংকটা ঠিক নেই। গ্রুপ থেকে পুরো লিংক কপি করে দিন।' }); };
    return html`<${Page}>
<div style=${card}>
<h2 style="font-size: 20px">নতুন ট্রিপের খাতা</h2>
<label for="tn">ট্রিপের নাম</label>
<input id="tn" type="text" maxlength="40" placeholder="যেমন Yellowstone, ডিসেম্বর" value=${s.tripName} onInput=${(e) => this.setState({ tripName: e.target.value })} style=${field} />
<button onClick=${() => this.open(newCode(), { name: s.tripName.trim(), kids: {}, at: Date.now() })} style="min-height: 50px; border: 0; border-radius: 12px; background: #0B5A3C; color: #FFFFFF; font-size: 18px; font-weight: 700">নতুন খাতা খুলুন</button>
</div>
<div style=${card}>
<h2 style="font-size: 20px">কেউ লিংক পাঠিয়েছে?</h2>
<label for="ln">লিংকটা এখানে পেস্ট করুন</label>
<input id="ln" type="text" autocomplete="off" value=${s.link} onInput=${(e) => this.setState({ link: e.target.value, error: '' })} style=${field} />
<button onClick=${join} style="min-height: 50px; border: 1px solid #0B5A3C; border-radius: 12px; background: #FFFFFF; color: #0B5A3C; font-size: 17px; font-weight: 700">সেই খাতায় যান</button>
${s.error ? html`<p role="alert" style="color: #A3420A; font-weight: 600">${s.error}</p>` : null}
</div>
<//>`;
  }
}

render(html`<${App} />`, document.getElementById('app'));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* the app works without it */ });
