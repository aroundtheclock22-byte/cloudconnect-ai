// Sample data for store screenshots (fictional people; 555 numbers). Times are relative to "now".
const ago = (min) => new Date(Date.now() - min * 60_000).toISOString();
const today = (h, m) => { const d = new Date(); d.setHours(h, m, 0, 0); return d.toISOString(); };

const contacts = [
  ['Olivia', 'Park', 'Contoso', '+12125550101', true], ['Liam', 'Smith', 'Fabrikam', '+13105550102', true], ['Sophia', 'Nguyen', 'Northwind Traders', '+16175550123', false],
  ['Noah', 'Garcia', 'Tailspin Toys', '+17185550144', false], ['Ava', 'Martin', 'Adventure Works', '+13125550105', false], ['Ethan', 'Brooks', 'Litware', '+14155550166', false],
  ['Mia', 'Rossi', 'Wide World Importers', '+12065550177', false], ['Lucas', 'Okafor', 'Proseware', '+15125550188', false], ['Isabella', 'Chen', 'Coho Winery', '+17025550199', false],
  ['James', 'Patel', 'Margie’s Travel', '+13035550110', false], ['Harper', 'Kim', 'Fourth Coffee', '+16465550121', false],
].map(([firstName, lastName, company, phone, favorite], i) => ({ id: `c${i}`, firstName, lastName, company, phones: [phone], favorite }));

const calls = [
  { direction: 'inbound', from: '+12125550101', to: '+18454479837', startedAt: ago(12), answeredAt: ago(12), durationSeconds: 412, sentiment: 'positive' },
  { direction: 'outbound', from: '+18454479837', to: '+13105550102', startedAt: ago(55), answeredAt: ago(54), durationSeconds: 187 },
  { direction: 'inbound', from: '+17185550144', to: '+18454479837', startedAt: ago(140), answeredAt: null, durationSeconds: 0 },
  { direction: 'inbound', from: '+16175550123', to: '+18454479837', startedAt: ago(260), answeredAt: ago(260), durationSeconds: 1265, sentiment: 'positive' },
  { direction: 'outbound', from: '+18454479837', to: '+14155550166', startedAt: ago(60 * 22), answeredAt: ago(60 * 22), durationSeconds: 95 },
  { direction: 'inbound', from: '+12065550177', to: '+18454479837', startedAt: ago(60 * 26), answeredAt: ago(60 * 26), durationSeconds: 640, sentiment: 'neutral' },
  { direction: 'outbound', from: '+18454479837', to: '+15125550188', startedAt: ago(60 * 49), answeredAt: ago(60 * 49), durationSeconds: 302 },
  { direction: 'inbound', from: '+13035550110', to: '+18454479837', startedAt: ago(60 * 51), answeredAt: null, durationSeconds: 0 },
  { direction: 'outbound', from: '+18454479837', to: '+17025550199', startedAt: ago(60 * 75), answeredAt: ago(60 * 75), durationSeconds: 58 },
  { direction: 'inbound', from: '+16465550121', to: '+18454479837', startedAt: ago(60 * 98), answeredAt: ago(60 * 98), durationSeconds: 721, sentiment: 'positive' },
].map((c, i) => ({ id: `k${i}`, status: 'completed', ...c }));

const conversations = [
  { participants: ['+12125550101'], contactName: 'Olivia Park', lastMessage: 'Perfect — the signed proposal is in your inbox.', lastMessageAt: ago(8), unread: 2 },
  { participants: ['+13105550102'], contactName: 'Liam Smith', lastMessage: 'Sure, 3pm works. See you then.', lastMessageAt: ago(47), unread: 0 },
  { kind: 'team_chat', participants: [], title: 'Sales team', lastMessage: 'Sophia: Contoso renewal is closed 🎉', lastMessageAt: ago(95), unread: 4 },
  { participants: ['+17185550144'], contactName: 'Noah Garcia', lastMessage: 'Can you send the updated quote?', lastMessageAt: ago(150), unread: 1 },
  { participants: ['+14155550166'], contactName: 'Ethan Brooks', lastMessage: 'Thanks for the quick help today!', lastMessageAt: ago(60 * 23), unread: 0 },
  { participants: ['+12065550177'], contactName: 'Mia Rossi', lastMessage: 'Delivery confirmed for Thursday morning.', lastMessageAt: ago(60 * 27), unread: 0 },
  { participants: ['+15125550188'], contactName: 'Lucas Okafor', lastMessage: 'Got it. I will loop in our finance lead.', lastMessageAt: ago(60 * 50), unread: 0 },
  { participants: ['+17025550199'], contactName: 'Isabella Chen', lastMessage: 'See you at the tasting on Friday.', lastMessageAt: ago(60 * 76), unread: 0 },
].map((c, i) => ({ id: `t${i}`, kind: 'sms', title: null, number: '+18454479837', ...c }));

const thread = [
  ['inbound', 'Hi! Quick question before we sign — does the plan include call recording for the whole team?', 34],
  ['outbound', 'Hi Olivia! Yes — recording and AI call summaries are included for every user on the Business plan.', 31],
  ['inbound', 'Great. And we can keep our existing numbers?', 29],
  ['outbound', 'Absolutely. We port them for you, usually within 7–10 business days, with no downtime.', 26],
  ['inbound', 'Perfect — the signed proposal is in your inbox.', 8],
  ['inbound', 'Looking forward to getting started 🙌', 8],
].map(([direction, body, m], i) => ({ id: `m${i}`, direction, status: direction === 'outbound' ? 'delivered' : 'received', body, createdAt: ago(m) }));

const voicemails = [
  { from: '+17185550144', contactName: 'Noah Garcia', durationSeconds: 42, aiSummary: 'Wants an updated quote for 25 seats before Friday and asked about annual billing discounts.', createdAt: ago(138), isRead: false },
  { from: '+13035550110', contactName: 'James Patel', durationSeconds: 27, aiSummary: 'Confirming tomorrow’s 10 am onboarding call; will bring two colleagues from support.', createdAt: ago(60 * 51), isRead: false },
  { from: '+12065550177', contactName: 'Mia Rossi', durationSeconds: 63, aiSummary: 'Shipment arrived early. Needs the signed delivery receipt emailed to accounts payable.', createdAt: ago(60 * 74), isRead: true },
  { from: '+15125550188', contactName: 'Lucas Okafor', durationSeconds: 18, aiSummary: 'Returning your call — free after 2 pm today, otherwise any time Thursday.', createdAt: ago(60 * 120), isRead: true },
].map((v, i) => ({ id: `v${i}`, transcript: null, ...v }));

const me = { id: 'u1', email: 'avery@northwind.example', firstName: 'Avery', lastName: 'Chen', extension: '101', organization: { name: 'Northwind Traders' } };
const meetings = [
  { id: 'mt1', title: 'Weekly pipeline review', joinCode: '4825519', scheduledStart: today(15, 0) },
  { id: 'mt2', title: 'Contoso onboarding kickoff', joinCode: '7712043', scheduledStart: today(16, 30) },
];

function route(method, url) {
  const p = url.split('?')[0];
  if (p === '/v1/auth/login') return { accessToken: 'preview', refreshToken: 'preview', expiresIn: 900, user: me };
  if (p === '/v1/auth/refresh') return { accessToken: 'preview', refreshToken: 'preview', expiresIn: 900, user: me };
  if (p === '/v1/auth/me') return me;
  if (p === '/v1/calls') return { data: calls, total: calls.length };
  if (p === '/v1/conversations') return conversations;
  if (/^\/v1\/conversations\/[^/]+\/messages$/.test(p)) return thread;
  if (p === '/v1/voicemails') return voicemails;
  if (p === '/v1/contacts') {
    const q = new URLSearchParams(url.split('?')[1] ?? '').get('q')?.toLowerCase();
    const rows = q ? contacts.filter((c) => `${c.firstName} ${c.lastName} ${c.company}`.toLowerCase().includes(q)) : contacts;
    return { data: rows, total: rows.length };
  }
  if (p === '/v1/meetings') return meetings;
  if (method !== 'GET') return {};
  return [];
}
module.exports = { route };
