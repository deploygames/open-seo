import { DurableObject } from "cloudflare:workers";

/**
 * Retain the existing SQLite namespace under its original class/Worker identity.
 * No constructor, SQL, KV writes, or deletes: existing conversations stay stored.
 * This freezes old chat use; it does not restore the removed onboarding UI.
 */
export class OnboardingChatAgent extends DurableObject {
  override fetch(): Response {
    return new Response("Onboarding chat is archived", { status: 410 });
  }
}
