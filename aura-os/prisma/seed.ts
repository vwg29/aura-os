import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  // Create default permissions
  const permissions = [
    { key: "dashboard.view", name: "View Dashboard", category: "General" },
    { key: "inventory.view", name: "View Inventory", category: "Inventory" },
    { key: "inventory.edit", name: "Edit Inventory", category: "Inventory" },
    { key: "inventory.transfer", name: "Transfer Stock", category: "Inventory" },
    { key: "employees.manage", name: "Manage Employees", category: "HR" },
    { key: "branches.manage", name: "Manage Branches", category: "Organization" },
    { key: "agencies.manage", name: "Manage Agencies", category: "Organization" },
    { key: "reports.view", name: "View Reports", category: "Analytics" },
    { key: "complaints.view", name: "View Complaints", category: "Communication" },
    { key: "complaints.create", name: "Create Complaints", category: "Communication" },
    { key: "settings.manage", name: "Manage Settings", category: "System" },
  ];

  for (const perm of permissions) {
    await db.permission.upsert({
      where: { key: perm.key },
      update: {},
      create: perm,
    });
  }

  console.log("✓ Default permissions created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });