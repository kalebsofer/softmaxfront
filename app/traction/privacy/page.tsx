import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'traxn - Privacy Policy',
  description: 'Privacy Policy for the traxn mobile app.',
}

export default function TractionPrivacy() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="pt-6 md:pt-10 pb-16">
        <div className="container max-w-3xl">
          <h1 className="text-[34px] md:text-[44px] font-semibold tracking-[-0.04em] leading-[1.05] mb-2 text-ink">traxn - Privacy Policy</h1>
          <p className="text-base text-ink/60 mb-8"><strong className="text-ink">Last Updated</strong>: December 23, 2026</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Introduction</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">
            traxn (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), operated by Softmax Ltd, provides the traxn mobile application (the &quot;App&quot;). This Privacy Policy explains how we collect, use, share, and protect your personal information when you use our App.
          </p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">
            By using the App, you agree to the collection and use of information in accordance with this Privacy Policy.
          </p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Information We Collect</h2>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Account Information</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">When you create an account, we collect:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Name</strong> (first and last name)</li>
            <li><strong className="text-ink">Email address</strong></li>
            <li><strong className="text-ink">Phone number</strong> (optional)</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">You may also provide optional profile information such as date of birth and an avatar.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">You can sign up using email and password, Google Sign-In, or Apple Sign-In. If you use a third-party sign-in method, we receive your name and email address from that provider. We also support anonymous device-based accounts that do not require personal contact information.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Depending on your version of the App and where you are, you may also be able to sign in in these ways. Each one is optional, and you can see and remove the ways linked to your account in Settings, under Security, as long as one is left.</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Phone number.</strong> Firebase (Google) sends a one-time code to your phone by text message and checks it. Your phone number is stored with your sign-in account in Firebase, and the App shows it to you in Settings. To stop abuse, Firebase also checks that the request comes from our genuine App, using Play Integrity on Android and Apple&apos;s push service or a reCAPTCHA check on iOS. Google may process your phone number to prevent spam and abuse of its services.</li>
            <li><strong className="text-ink">Email code.</strong> We email you a six-digit code instead of using a password. We send the email through Postmark: Postmark receives your email address and the code, and we switch off its open and link tracking. While a code is waiting to be used, we keep a scrambled (keyed hash) form of your address and of the code, with the IP address and device identifier that asked for it, to limit repeated requests; we delete these records within 2 days. Your email address is stored with your sign-in account in Firebase.</li>
            <li><strong className="text-ink">Passkey.</strong> Your device or password manager (such as iCloud Keychain or Google Password Manager) creates the passkey and keeps its private key. We store only the public key, an identifier for it, a counter, how your device connects to it, an optional name you give it, and when it was created and last used. Your fingerprint, face or device code is checked on your device and never reaches us.</li>
            <li><strong className="text-ink">TikTok.</strong> If you sign in with TikTok, TikTok asks you to allow us its basic profile information. We receive your TikTok account identifier for traxn (an ID that TikTok creates for our app) and your TikTok display name. We store the identifier to recognize you next time and use the display name as the name on your account. We do not receive your TikTok email address, phone number, videos, followers or messages, and we use TikTok&apos;s access token once and do not keep it. TikTok&apos;s handling of your data is under the <a href="https://www.tiktok.com/legal/privacy-policy" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors" target="_blank" rel="noopener noreferrer">TikTok Privacy Policy</a>.</li>
            <li><strong className="text-ink">Apple on Android.</strong> Sign in with Apple also works on Android, through a page from Apple, and we receive the same name and email address as on iPhone.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you use the App with a device-based account and then sign in to an account you already have, what you tracked can move to that account: your habits and check-ins, tasks, journal entries, connections and groups. Where both have something, the App asks you what to keep. What it says will be deleted is removed from view straight away and permanently deleted after 14 days. We keep a record that the move happened, with identifiers and counts and no names or text, until the account is deleted.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Health and Fitness Data</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">The App is a habit and task tracking tool. We collect:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Habit and task names, descriptions, and categories</li>
            <li>Completion logs (date, value, and completion status)</li>
            <li>Streak and completion rate metrics</li>
            <li>Schedule and reminder preferences</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Apple Health and Health Connect.</strong> You can optionally link a habit to one metric from Apple Health (iOS) or Health Connect (Android), such as steps, distance, active energy, flights climbed, exercise and workout minutes, sleep, mindful minutes, water, caffeine, weight, or wheelchair pushes. When you do, the App reads that metric on your device, reduces it to a single total per day, and uses it to mark the habit complete. Only that daily total for each linked habit is stored with your account so the habit stays in sync across your devices. Raw samples, timestamps, routes, and source devices never leave your device. If you log a linked habit by hand, the App writes that entry back to Apple Health or Health Connect so your records agree. Health data is read only after you grant permission in the system dialog, and we never use it for advertising, analytics, or research, never sell it, never share it with third parties, and never store it in iCloud. If you share a linked habit or add it to a group, its daily progress is visible to those people in the same way as any other habit. You can unlink a habit, disconnect all habits under Settings &gt; Health data, or revoke access in the Apple Health or Health Connect settings at any time; totals already synced stay on the habit until you delete the habit or your account.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">User-Generated Content</h3>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Custom habit and task names, descriptions, and categories</li>
            <li>Feedback and bug report text, including steps to reproduce and expected behavior</li>
            <li>Photos or screenshots submitted with bug reports (up to 5 per report)</li>
            <li>Journal entries, described under <a href="#journal" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Journal</a></li>
            <li>Goals and what you write to plan them, described under <a href="#goals" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Goals and AI</a></li>
          </ul>

          <h3 id="journal" className="scroll-mt-24 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Journal</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">The Journal is an optional private diary, with one entry for each day. If you use it, we store the text of each entry, whether you type it or dictate it, the day it belongs to, and when it was last changed.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Entries are stored on our servers with your account so that you can read them on your devices. The text is encrypted before it is written to our database, and the database never holds it in readable form. This is not end-to-end encryption: our servers hold the key and decrypt an entry to show it to you.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Your entries are never shown to friends, followers or group members, are never sent to an AI provider, and are never used for advertising or analytics. Their text is kept out of our logs, crash reports and session diagnostics.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">The App keeps your entries for the last seven days, and any writing that has not been saved yet, on your device so that you can read and write without a connection. They are removed from the device when you sign out.</p>

          <h3 id="goals" className="scroll-mt-24 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Goals and AI</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Goals is an optional feature for people signed in to an account. You say what you want to achieve in your own words, talk it through with a coach, and review a suggested plan of habits that you can change at any point. Older versions of the App ask a few questions instead, and your answers are stored and sent in the same way as a conversation.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you use it, we store your goal in your own words, your conversation with the coach, the plans drafted for you and their history, the habits you create from them and any instructions written for them, the measures and checkpoints of a goal and the values you record for them, your coaching settings, and when you accepted the notice about AI. We also count your use of Goals, because its use is limited. The App keeps a copy of your goals on your device so that you can see them without a connection, and removes it when you sign out.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">What is sent to Anthropic.</strong> To reply to you and to build and change your plan, our servers send the following to Anthropic, the company behind the Claude AI models: your goal, what you write in its conversation, today&apos;s date, and your plan with its habits and their instructions. Once a goal is under way, we also send how that goal&apos;s habits are going (which days were done, missed or not logged, and amounts where a habit counts them), the values you record for the goal, and its checkpoints, so that the coaching fits what happened. Your other habits are sent only if you switch on &quot;Use my other habits&quot; for a goal, and then only their names, schedules and targets.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We do not send your name, email address, username, account ID or device details, and we do not send your journal or anything about your friends or groups. Health readings are not sent, except that when a goal&apos;s own habit is filled in from Apple Health or Health Connect, its daily total is sent like any other amount. What you write is sent as you wrote it, so leave out anything you do not want Anthropic to process.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Check-ins.</strong> The App may suggest a check-in on a goal, on Home and, if you allow it, by notification. Nothing is sent to Anthropic for a check-in until you open it. You can turn check-ins off, see what is sent, and stop the use of AI for your goals at any time in Settings, under AI and coaching. Stopping keeps your goals, habits and conversations, and nothing more is sent.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Your permission.</strong> Before anything is sent for the first time, and again whenever what is sent changes, the App tells you that Goals uses AI from Anthropic and what is sent, and asks you to agree. If you choose &quot;Not now&quot;, nothing is sent. Nothing is added to your habits until you confirm the plan or a suggested change.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">What Anthropic does with it.</strong> Anthropic processes this text for us as a processor under its <a href="https://www.anthropic.com/legal/commercial-terms" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors" target="_blank" rel="noopener noreferrer">Commercial Terms</a> and <a href="https://www.anthropic.com/legal/data-processing-addendum" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors" target="_blank" rel="noopener noreferrer">Data Processing Addendum</a>, and those terms do not allow it to train its models on it. Anthropic <a href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors" target="_blank" rel="noopener noreferrer">deletes inputs and outputs within 30 days</a>, except where it needs to keep them longer to enforce its usage policy or to comply with the law. Anthropic may process it outside your country, and its Data Processing Addendum includes standard contractual clauses and the UK Addendum for transfers.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Who can see it.</strong> Your goals, conversations, plans and recorded values are never shown to friends, followers or group members. Habits created from a goal start with their moments visible to no one; if you later share a habit, it is shared like any other habit. What you write in Goals, and the plans made from it, is kept out of our logs, crash reports and session diagnostics.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Plans, replies and check-ins are written by AI. They can be wrong, and they are not medical advice.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Cloudflare (human check).</strong> If you ask for more goals, we run a short check that you are a person and not a program, using Cloudflare Turnstile. The check runs only when you ask for it. To run it, your device connects to Cloudflare, which processes your IP address, your browser or device&apos;s User-Agent and TLS fingerprint, and the page the check is on. Cloudflare does this on our behalf to detect and block bots, and, as a controller in its own right, to improve its bot detection. See Cloudflare&apos;s <a href="https://www.cloudflare.com/turnstile-privacy-policy/" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors" target="_blank" rel="noopener noreferrer">Turnstile Privacy Addendum</a>. We check the result with Cloudflare and do not keep it. We keep only that your account was given more goals, how many and when, and we delete that with your account.</p>

          <h3 id="dictation" className="scroll-mt-24 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Microphone and Dictation</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">You can speak instead of typing in the Journal and in Goals. The App uses the microphone only after you tap a microphone button, and your device asks for your permission the first time.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Your phone turns what you say into text. Where it cannot do that itself, a speech service processes the audio: Apple&apos;s on iOS, and on Android Google&apos;s or the one set as your phone&apos;s default. That processing is under that company&apos;s own terms. traxn never records or keeps your voice, and your audio never reaches our servers. The text appears in the field for you to read and change, and from then on it is handled exactly like text you type.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Dictation is always optional. You can turn the microphone off in your device settings at any time and type instead.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Community and Social Data</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">traxn includes optional community features (shared habits, partnerships, and groups) that let you connect with other people, share your progress, and encourage each other. These features are only available after you create an account with an email address and claim a username; anonymous device-based accounts cannot access community features.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">When you use community features, the following information is created and processed:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Public profile:</strong> your chosen username (display name), your avatar (provided by your sign-in provider), and the date you joined.</li>
            <li><strong className="text-ink">Connection codes and invite links:</strong> a shareable code in the form TRACT-XXXXXX and a corresponding invite link. Anyone you give this code or link to can view a preview of your public profile (username, avatar, join date, and, unless you hide them, your aggregate streak and habit-count statistics) and send you a connection request.</li>
            <li><strong className="text-ink">Shared habit data:</strong> when you share a habit or join a group, the habit&apos;s name, your completion progress, streaks, completion rate, and group leaderboard ranking become visible to the people you have shared with or the members of that group.</li>
            <li><strong className="text-ink">Messages and interactions:</strong> comments, &quot;nudges&quot; (with optional messages), @mentions, and emoji reactions that you send. These are stored and shown to the other participants in the relevant share or group, and may appear in their community activity feed.</li>
            <li><strong className="text-ink">Connections and group membership:</strong> the list of people you are connected to and the groups you belong to.</li>
            <li><strong className="text-ink">Safety actions:</strong> records of users you block and reports you submit about other users.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">You control how much you share: you can hide your statistics from the community, change or regenerate your connection code, block other users, report abusive content or behavior, and leave any group or end any share at any time.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Device Information</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We collect certain device information to provide core App functionality:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Device identifier</strong> (a unique ID generated and stored locally on your device)</li>
            <li>Device model, platform (iOS/Android), and operating system version</li>
            <li>App version</li>
          </ul>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Diagnostics and Usage Data</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">To maintain and improve the App, we collect:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Crash data</strong> (crash logs and exception reports via Sentry)</li>
            <li><strong className="text-ink">Performance data</strong> (app launch time, request latency, and error rates)</li>
            <li><strong className="text-ink">Session diagnostics</strong> (interaction and error data via LogRocket for debugging purposes, linked to your account; authentication credentials, community message content, Journal entries, what you write in Goals and feedback reports are excluded from capture)</li>
            <li><strong className="text-ink">Bug report diagnostics</strong> (device model, OS version, app version, screen size, locale, timezone, and network type, collected only when you submit a bug report)</li>
          </ul>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Push Notification Tokens</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you enable push notifications, we collect your Expo push notification token along with your device platform and model to deliver habit and task reminders.</p>

          <h3 id="purchases" className="scroll-mt-24 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Purchases and traxn Pro</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">traxn Pro is an optional paid upgrade, sold as a subscription or a one-time purchase, and you can also buy traxn tokens for Goals. You pay through the App Store or Google Play. We never receive your card or bank details.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Your Pro status.</strong> While you have traxn Pro, a ring around your avatar shows it to the people you are connected with or share a group with. You can hide it from them in Settings, under traxn Pro, with &quot;Show the Pro ring to others&quot;.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Your purchase history.</strong> We store what you bought and when, the price, currency and store country, the store&apos;s transaction numbers, any offer used, whether a free trial is running and when it ends, whether a subscription renews, refunds, and the traxn tokens you receive and use. We use this to give you what you paid for, to restore it on another phone, to answer support requests and to keep our accounts.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">RevenueCat.</strong> We use RevenueCat to check purchases with the App Store and Google Play. Where traxn Pro is available to you, the App connects to RevenueCat even if you never buy anything. RevenueCat receives your traxn account ID, your purchases, and basic device and app details such as the operating system, app version, language and currency. We do not send it your name, email address, habits, journal, goals or health data.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Trial reminders.</strong> If you start a free trial on Android, we remind you before the first charge, by notification if you allow notifications and by email if your account has an email address. Every such email has a link to stop them.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Changing to a one-time purchase.</strong> If you buy traxn Pro for Life while a Google Play subscription is running, we ask Google Play to stop that subscription from renewing, using its order number.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Partner codes.</strong> Creators and other partners can give you a code for an offer. If you open a partner&apos;s link, enter a code or tell us who sent you, we store the code, how it reached us and when, with your account. On Android, the App also reads the Google Play install referrer to see whether a partner&apos;s link led to the install. This is separate from ad measurement and does not depend on that setting. A code that has not been used stops applying after 30 days at most. If you buy with a partner&apos;s offer, we record which partner it came from, so that we can pay them. We do not tell partners who you are.</p>

          <h3 id="ad-measurement" className="scroll-mt-24 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Ad Measurement (AppsFlyer)</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We advertise traxn on Google, Apple, Meta (Facebook and Instagram) and TikTok. To understand which ads bring people who go on to use the App, and what each of those people costs us, we use AppsFlyer, a mobile measurement company. AppsFlyer acts as our processor: it handles this data on our instructions and under a data processing agreement with us.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">When it is on.</strong> If you are in the European Economic Area, the United Kingdom or Switzerland, ad measurement stays off until you allow it. The App asks you after you sign in, and asks again if what it covers changes, and nothing is sent to AppsFlyer unless you choose &quot;Allow&quot;. Everywhere else, ad measurement is on by default. Wherever you are, you can turn it off at any time in Settings &gt; Privacy &gt; Ad measurement, and the App works exactly the same with it off. The App works out which applies from your device&apos;s time zone and region settings, and asks you if it cannot tell.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">What AppsFlyer receives while it is on:</strong></p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>a random ID that AppsFlyer creates for this installation of the App, and a random ID we create for it (neither is your name, email or account ID);</li>
            <li>which ad, if any, led to the install: the ad network, campaign, ad group and ad, the app or site it was shown on, and for an Apple ad the ID of the search keyword it was matched to, using the Google Play install referrer on Android and Apple&apos;s AdServices on iOS;</li>
            <li>basic device and app details: device model, operating system and app version, language, and your IP address, from which AppsFlyer works out your country;</li>
            <li>when the App is installed and opened, and when you make an account (but not how), create a habit, check one in (and whether that was in the App, from the widget or automatically), or join a group;</li>
            <li>when you start a free trial, start a subscription or make a one-time purchase in the App, and when a free trial turns into a paid subscription, with the amount charged and its currency and nothing else about the purchase.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">What AppsFlyer never receives:</strong> your name, email address, phone number or account ID; the names, categories or details of your habits; any health or fitness readings; anything you share with friends or groups; which product you bought, the offer you used or a partner code. We do not use your device&apos;s advertising ID (IDFA on iPhone, Advertising ID on Android), and we do not ask iOS for permission to track you.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Google.</strong> For installs that came from a Google ad, AppsFlyer shares these events, including purchases and their amounts, with Google, so that Google Ads can tell us which of its ads worked. Google acts as an independent controller for this data under its own terms. We tell Google not to use it to show you personalized ads.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Meta.</strong> For installs that came from an ad on Facebook or Instagram, AppsFlyer shares these events, including purchases and their amounts, with Meta, so that Meta can tell us which of its ads worked. Meta acts as an independent controller for this data under its own terms. We do not use it to show you personalized ads.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">TikTok.</strong> For installs that came from an ad on TikTok, AppsFlyer shares these events, including purchases and their amounts, with TikTok, so that TikTok can tell us which of its ads worked. TikTok acts as an independent controller for this data under its own terms. We do not use it to show you personalized ads.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Why, and our legal basis.</strong> We use this information only to measure how well our advertising works, for example how much we spend for each person who creates their first habit, and whether the people an ad brings go on to pay for traxn Pro. In the European Economic Area, the United Kingdom and Switzerland, our legal basis is your consent, which also covers storing and reading the identifiers on your device under the UK Privacy and Electronic Communications Regulations and the EU ePrivacy rules. Elsewhere, our legal basis is our legitimate interest in measuring and improving our advertising, which we balance against your interests by sending no names, contact details, habit content or health data, using no advertising ID, and letting you switch it off at any time.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">How long we keep it.</strong> We keep the measurement record for an installation while you use traxn, and delete it with your account (within 14 days of you deleting it), or straight away when you turn ad measurement off. Where ad measurement is on by default, that record can start before you have signed in. If nobody signs in on that installation within 90 days, we remove its IDs, and what is left is a count of installs by day and by ad. AppsFlyer keeps event-level data for 90 days, and aggregated reports that do not identify you for up to 25 months.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Changing your mind.</strong> Turn off Settings &gt; Privacy &gt; Ad measurement at any time. The App and our servers stop sending data to AppsFlyer immediately, and we delete the measurement data we hold for that installation. Turning it off does not affect what was processed before.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">International transfers.</strong> AppsFlyer is based in Israel, which the UK and the EU recognise as providing adequate protection for personal data.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Your rights.</strong> You can ask us for a copy of this data, or ask us to delete it, by emailing <a href="mailto:support@softmaxco.io" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">support@softmaxco.io</a>. We will pass deletion requests on to AppsFlyer.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">How We Use Your Information</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We use the information we collect for the following purposes:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">App Functionality:</strong> to authenticate your account, sync your data across devices, deliver push notification reminders, store your journal, turn your goals into suggested habits, and provide customer support.</li>
            <li><strong className="text-ink">Purchases:</strong> to provide traxn Pro and traxn tokens, apply offers and partner codes, pay partners, and keep the financial records we need, as described under <a href="#purchases" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Purchases and traxn Pro</a>.</li>
            <li><strong className="text-ink">Keeping Goals available:</strong> to apply usage limits to Goals, and to check that a request for more goals comes from a person.</li>
            <li><strong className="text-ink">Analytics:</strong> to understand app performance, diagnose crashes and errors, and improve the user experience. Analytics data is linked to your identity to help us debug issues and understand usage patterns.</li>
            <li><strong className="text-ink">Ad measurement:</strong> to measure which of our own ads bring people to the App, through AppsFlyer, as described under <a href="#ad-measurement" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Ad Measurement</a>.</li>
          </ul>
          <p className="text-base mb-4 leading-[1.65] font-medium text-ink">We do not use your data for:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Third-party advertising</li>
            <li>Showing you personalized or targeted ads</li>
            <li>Sharing with data brokers</li>
            <li>Tracking you across other apps or websites</li>
          </ul>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">How We Share Your Information</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We share your information only with the following service providers, solely to operate and maintain the App:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Firebase (Google)</strong> - authentication, file storage: email, name, phone number if you sign in with it (and the text message with your code), auth tokens, bug report attachments.</li>
            <li><strong className="text-ink">Postmark</strong> - sending sign-in codes by email, only if you sign in with an email code: your email address and the code, with open and link tracking off.</li>
            <li><strong className="text-ink">TikTok</strong> - signing in with TikTok, only if you choose it: TikTok tells us your TikTok account identifier for traxn and your display name. For signing in, we send TikTok nothing about you beyond the sign-in request.</li>
            <li><strong className="text-ink">Sentry</strong> - crash reporting and performance monitoring: crash logs, performance metrics, device info.</li>
            <li><strong className="text-ink">LogRocket</strong> - session replay and error debugging: user ID, session interaction data, error events.</li>
            <li><strong className="text-ink">Expo</strong> - push notification delivery: push notification tokens, device platform.</li>
            <li><strong className="text-ink">Anthropic</strong> - grouping in-app feedback so duplicate reports are handled together: feedback report text and the screen it was sent from, never your name, username or email.</li>
            <li><strong className="text-ink">Anthropic</strong> - the coach in Goals, its plans and its check-ins: goal text, the conversation, the plan with its habits and instructions, and how the goal&apos;s habits and measures are going, as described under <a href="#goals" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Goals and AI</a>, never your name, username, email or account ID.</li>
            <li><strong className="text-ink">Cloudflare</strong> - checking that a request for more goals comes from a person: IP address, User-Agent, TLS fingerprint and the page the check is on, only when you ask for more goals.</li>
            <li><strong className="text-ink">Render</strong> - hosting our servers and database, in Frankfurt, Germany: the data stored with your account, with Journal entries encrypted.</li>
            <li><strong className="text-ink">Resend</strong> - delivering feedback reports to our team by email: report text, diagnostics, your account email as the reply address. Also sending you trial reminders: your email address and, where we have it, your first name.</li>
            <li><strong className="text-ink">GitHub</strong> - tracking bug reports in a private repository: bug report text and diagnostics, never your email.</li>
            <li><strong className="text-ink">AppsFlyer</strong> - measuring which of our ads lead to installs and use, while ad measurement is on: random install IDs, ad source, device and app details, IP address, app opens, account created, habit created, check-in and group joined events, and free trials, subscriptions and one-time purchases with the amount and currency only.</li>
            <li><strong className="text-ink">RevenueCat</strong> - checking and keeping track of purchases: your account ID, purchase history, and basic device and app details, never your name or email.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">These providers process data on our behalf and are contractually obligated to use it only for the purposes described above. The community features have not added any new third-party service providers.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Cloudflare.</strong> Cloudflare is also an independent controller for the human check data it uses to improve its bot detection, as described under <a href="#goals" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Goals and AI</a>.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Speech services.</strong> Where your phone cannot turn speech into text itself, the audio goes from your phone to a speech service, as described under <a href="#dictation" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Microphone and Dictation</a>. It never reaches our servers.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Google Ads.</strong> For installs that came from a Google ad, and while ad measurement is on, AppsFlyer shares the events listed under <a href="#ad-measurement" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Ad Measurement</a>, including purchases and their amounts, with Google so that Google Ads can report which of its ads worked. Google receives them as an independent controller, and we tell Google not to use them for personalized ads.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">Meta.</strong> For installs that came from an ad on Facebook or Instagram, and while ad measurement is on, AppsFlyer shares the same events with Meta so that Meta can report which of its ads worked. Meta receives them as an independent controller.</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]"><strong className="text-ink">TikTok ads.</strong> For installs that came from an ad on TikTok, and while ad measurement is on, AppsFlyer shares the same events with TikTok so that TikTok can report which of its ads worked. TikTok receives them as an independent controller. This is separate from signing in with TikTok.</p>
          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">Sharing With Other Users</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">When you use community features, you share information directly with other people you choose to connect with. Your username, avatar, shared habit progress, comments, nudges, reactions, and group leaderboard standing are visible to your connections and the members of groups you join, and anyone you give your connection code or invite link to can view a preview of your public profile. This sharing is initiated by you and only occurs when you opt into community features. We do not make your community activity public on the open internet or to users you have not connected with.</p>
          <p className="text-base mb-4 leading-[1.65] font-medium text-ink">We do not sell your personal information. We do not share your data with data brokers, and the only data an advertising company receives is the ad measurement data described under <a href="#ad-measurement" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Ad Measurement</a>, which is never used to show you personalized ads.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Data Retention</h2>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Your account data and habit/task data are retained as long as your account is active.</li>
            <li>When you delete your account, we initiate deletion of your data with a 14-day grace period, after which your data is permanently removed from our systems.</li>
            <li>When you delete your account, your community data, including connections, shared habits, comments, nudges, reactions, group memberships, blocks, and reports, is deleted along with your account, and your username, avatar, and connection code are removed from public view.</li>
            <li>Journal entries are kept until you delete them or your account. Deleting an entry removes it from our database straight away.</li>
            <li>Goals, their conversations, plans and recorded values are kept until you delete the goal or your account. Deleting a goal erases its text, conversation, plans and recorded values straight away; an empty record stays until your account is deleted, so that usage limits can be applied. Its habits are kept unless you choose to delete them too.</li>
            <li>Goal text sent to Anthropic is deleted by Anthropic within 30 days, with the exceptions described under <a href="#goals" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">Goals and AI</a>.</li>
            <li>When you delete your account, your Journal entries, goals, conversations, plans, recorded values and Goals usage records become inaccessible straight away and are permanently deleted with the account after the 14-day grace period.</li>
            <li>Data we delete can remain in our database host&apos;s backups for up to 7 days. Journal entries in a backup remain encrypted.</li>
            <li>Daily totals synced from Apple Health or Health Connect are retained with the linked habit and deleted with the habit or the account.</li>
            <li>Purchase history and partner codes are kept while you have an account. When your account is permanently deleted, we keep a record of each purchase and any partner it came from, with the store&apos;s transaction numbers and identifiers but without your name or email, because we need it for our accounts, for refunds and to pay partners.</li>
            <li>Records of email sign-in codes (a keyed hash of the address and the code, the IP address and the device identifier) are deleted within 2 days. Passkeys and the TikTok identifier linked to your account are kept until you remove them or delete your account.</li>
            <li>Crash and diagnostic logs are retained according to the retention policies of our service providers (Sentry and LogRocket).</li>
            <li>Ad measurement records are kept while you use the App and deleted with your account or when you turn ad measurement off. The IDs in a record are removed after 90 days if nobody has signed in on that installation; AppsFlyer keeps event-level data for 90 days and aggregated reports for up to 25 months.</li>
            <li>Bug reports and feedback are retained to improve the App and may be removed upon request.</li>
          </ul>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Data Security</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We take reasonable measures to protect your information:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Authentication tokens are stored in encrypted device storage (Secure Store on iOS, encrypted preferences on Android).</li>
            <li>All data transmitted between the App and our servers is encrypted using HTTPS/TLS.</li>
            <li>Journal entries are encrypted with AES-256-GCM before they are stored, with a separate key derived for each account. The master key is kept outside the database, so the database and its backups hold entries only in encrypted form.</li>
            <li>Passwords are never stored on your device; authentication is handled by Firebase.</li>
            <li>Authentication requests and responses, and the credentials sent with every request, are excluded from LogRocket and Sentry.</li>
            <li>Session recording is paused on the Journal screens, and Journal requests and responses are excluded from it.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">While we strive to protect your personal information, no method of electronic transmission or storage is completely secure. We cannot guarantee absolute security.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Your Rights and Choices</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">Depending on your jurisdiction, you may have the following rights:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Access:</strong> request a copy of the personal data we hold about you.</li>
            <li><strong className="text-ink">Correction:</strong> update or correct inaccurate personal information through your in-app profile settings.</li>
            <li><strong className="text-ink">Deletion:</strong> delete your account and associated data from within the App or by contacting us.</li>
            <li><strong className="text-ink">Push Notifications:</strong> disable push notifications at any time through your device settings.</li>
            <li><strong className="text-ink">Ad Measurement:</strong> turn ad measurement off at any time in Settings &gt; Privacy &gt; Ad measurement.</li>
            <li><strong className="text-ink">Health Data:</strong> unlink any habit, disconnect all habits under Settings &gt; Health data, or revoke access in Apple Health or Health Connect settings.</li>
            <li><strong className="text-ink">Journal:</strong> read, change or delete any entry at any time, or ask us for a copy of your entries at the address below.</li>
            <li><strong className="text-ink">Goals and AI:</strong> Goals is optional. Choose &quot;Not now&quot; on the AI notice and nothing is sent to Anthropic. You can stop using Goals at any time, and delete a goal to erase its text, answers and plans.</li>
            <li><strong className="text-ink">Microphone:</strong> turn off microphone access, and speech recognition on iOS, in your device settings at any time.</li>
            <li><strong className="text-ink">Anonymous Use:</strong> use the App with a device-based account without providing personal contact information. Community features and Goals are not available to anonymous accounts.</li>
            <li><strong className="text-ink">Community Privacy:</strong> hide your statistics from the community, change or regenerate your connection code, block other users, report abusive content or behavior, and leave any group or end any share at any time from within the App.</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">To exercise any of these rights, contact us at the address listed below.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">California Residents (CCPA)</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you are a California resident, you have the right to:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li>Know what personal information we collect, use, and disclose</li>
            <li>Request deletion of your personal information</li>
            <li>Not be discriminated against for exercising your privacy rights</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We do not sell personal information as defined by the California Consumer Privacy Act.</p>

          <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-ink/55 mt-8 mb-3">European Residents (GDPR)</h3>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you are located in the European Economic Area, the United Kingdom or Switzerland, our legal bases for processing your information are:</p>
          <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-base text-ink/60 leading-[1.65]">
            <li><strong className="text-ink">Contract:</strong> processing necessary to provide the App&apos;s services to you, including storing your journal, drafting the plans you ask for in Goals and providing what you buy</li>
            <li><strong className="text-ink">Legitimate Interest:</strong> processing necessary for analytics, crash reporting, improving the App, preventing abuse of a limited feature, and recording which partner a purchase came from</li>
            <li><strong className="text-ink">Consent:</strong> where required, such as for push notifications, ad measurement and the microphone</li>
          </ul>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">You may also have the right to data portability and the right to lodge a complaint with your local data protection authority.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Children&apos;s Privacy</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us so we can promptly delete it.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Changes to This Privacy Policy</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy within the App or on our website and updating the &quot;Last Updated&quot; date above. Your continued use of the App after changes are posted constitutes your acceptance of the updated policy.</p>

          <h2 className="font-mono text-xs font-normal uppercase tracking-[0.08em] text-ink/55 mt-12 mb-4 pt-5 border-t border-hairline">Contact Us</h2>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">If you have any questions about this Privacy Policy or our data practices, please contact us at:</p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">
            <strong className="text-ink">Email</strong>: <a href="mailto:support@softmaxco.io" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">support@softmaxco.io</a>
            <br />
            <strong className="text-ink">Website</strong>: <a href="https://softmaxco.io" className="text-ink underline underline-offset-4 hover:text-ink/60 transition-colors">https://softmaxco.io</a>
          </p>
          <p className="text-base text-ink/60 mb-4 leading-[1.65]">traxn is operated by Softmax Ltd, 46 Regents Park Road, London NW1 7SX, registered in England and Wales under company number 15897507.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
