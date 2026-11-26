import test from "node:test";
import assert from "node:assert/strict";

// Honeypot protection logic
function checkHoneypot(data) {
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return { isBot: true, action: "silently_drop" };
  }
  return { isBot: false };
}

// Admin role verification logic
function checkAdminAuthorization(user, profile) {
  if (!user || !user.id) {
    return { authorized: false, reason: "unauthenticated" };
  }
  if (!profile || (profile.role !== "admin" && profile.role !== "super_admin")) {
    return { authorized: false, reason: "forbidden" };
  }
  return { authorized: true };
}

test("Honeypot detector catches automated bot submissions", () => {
  const botSubmission = {
    customer_name: "Spam Bot",
    customer_phone: "9999999999",
    honeypot: "http://spam-link.com",
  };
  assert.equal(checkHoneypot(botSubmission).isBot, true);

  const humanSubmission = {
    customer_name: "Real Customer",
    customer_phone: "9876543210",
    honeypot: "",
  };
  assert.equal(checkHoneypot(humanSubmission).isBot, false);
});

test("Admin authorization rejects unauthenticated users and public roles", () => {
  // No user
  const unauth = checkAdminAuthorization(null, null);
  assert.equal(unauth.authorized, false);
  assert.equal(unauth.reason, "unauthenticated");

  // Public customer trying to access admin
  const customer = checkAdminAuthorization({ id: "user-123" }, { role: "customer" });
  assert.equal(customer.authorized, false);
  assert.equal(customer.reason, "forbidden");

  // Legitimate admin
  const admin = checkAdminAuthorization({ id: "admin-456" }, { role: "admin" });
  assert.equal(admin.authorized, true);

  // Super admin
  const superAdmin = checkAdminAuthorization({ id: "super-789" }, { role: "super_admin" });
  assert.equal(superAdmin.authorized, true);
});
