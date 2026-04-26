import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // This is a placeholder userId. In a real app, you'd get this from an authenticated user.
  // For seeding, we can use a fixed UUID.
  const exampleUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'; // Example UUID

  console.log(`Seeding data for user ID: ${exampleUserId}`);

  // Clean up existing data for this user to prevent duplicates on re-seed
  await prisma.colorSelection.deleteMany({
    where: { userId: exampleUserId },
  });

  const colors = [
    { hexValue: '#FF0000', rgbValue: 'rgb(255,0,0)', name: 'Red' },
    { hexValue: '#00FF00', rgbValue: 'rgb(0,255,0)', name: 'Green' },
    { hexValue: '#0000FF', rgbValue: 'rgb(0,0,255)', name: 'Blue' },
    { hexValue: '#FFFF00', rgbValue: 'rgb(255,255,0)', name: 'Yellow' },
    { hexValue: '#FFA500', rgbValue: 'rgb(255,165,0)', name: 'Orange' },
  ];

  for (const color of colors) {
    await prisma.colorSelection.create({
      data: {
        userId: exampleUserId,
        hexValue: color.hexValue,
        rgbValue: color.rgbValue,
        name: color.name,
      },
    });
  }

  console.log(`Seeded ${colors.length} color selections for user ${exampleUserId}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });