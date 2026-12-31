<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import SettleSnap from '$lib/components/SettleSnap.svelte';
  import CopyEmail from '$lib/components/CopyEmail.svelte';
  import { profile } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="Contact — Harshdeep Bilaiya"
  description="Contact Harshdeep Bilaiya: email, GitHub and LinkedIn. Based in Pune, India; working with clients across the USA, UK and EU."
  path="/contact/"
/>

<section class="block first">
  <div class="wrap">
    <Reveal stagger snap>
      <p class="eyebrow">01 — Contact</p>
      <h1>Say hello.</h1>
      <p class="lead">
        The fastest way to reach me is email. I am open to conversations about frontend engineering
        roles, AI product work, and collaborations — and happy to walk through any project on this
        site.
      </p>
    </Reveal>

    <div class="contact-grid">
      <Reveal stagger snap>
        <div class="card contact-card">
          <h2>Email</h2>
          <div class="email-row">
            <a class="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail />
          </div>
        </div>
      </Reveal>
      <Reveal stagger snap delay={80}>
        <div class="card contact-card">
          <h2>Elsewhere</h2>
          <ul class="links">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer"
                >GitHub — codeabider ↗</a
              >
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                >LinkedIn — Harshdeep Bilaiya ↗</a
              >
            </li>
          </ul>
        </div>
      </Reveal>
      <Reveal stagger snap delay={160}>
        <div class="card contact-card">
          <h2>Location &amp; background</h2>
          <p>Based in {profile.location}.</p>
          <p>
            10+ years in BFS and enterprise frontend work, with clients across the USA, UK and EU.
            See
            <a href={withBase('/experience/')}>experience</a> for the full story.
          </p>
        </div>
      </Reveal>
    </div>
    <Reveal snap>
      <p class="note">
        I do not publish a phone number or a resume PDF here — the experience pages carry the
        evidence, and I am glad to share a tailored resume on request.
      </p>
    </Reveal>
  </div>
</section>

<SettleSnap />

<style>
  .first {
    border-top: none;
  }
  .contact-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    margin-top: 2rem;
  }
  .contact-grid > :global(.reveal) {
    display: flex;
  }
  .contact-grid > :global(.reveal) > :global(.contact-card) {
    flex: 1;
    height: 100%;
  }
  .contact-card {
    padding: 1.6rem;
    min-width: 0;
  }
  .contact-card h2 {
    font-size: 1.35rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.75rem;
  }
  .contact-card p {
    max-width: var(--measure);
  }
  .contact-card a {
    color: var(--accent);
  }
  .email-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
  }
  .email-link {
    word-break: break-word;
  }
  .links {
    padding-left: 1.25rem;
    margin: 0;
    color: var(--ink-2);
  }
  .links li {
    margin-bottom: 0.7rem;
  }
  .links li::marker {
    color: var(--accent);
  }
  @media (max-width: 900px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }
  }
  .note {
    margin-top: 1.5rem;
    font-size: 0.92rem;
    color: var(--muted);
    max-width: var(--measure);
  }
</style>
