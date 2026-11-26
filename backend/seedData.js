const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Post = require('./models/Post');
const Platform = require('./models/Platform');

async function seed() {
  await mongoose.connect('mongodb://127.0.0.1:27017/creatorhub');
  console.log('Connected to MongoDB for admin & multi-creator seeding');

  const salt = await bcrypt.genSalt(10);
  const adminPasswordHash = await bcrypt.hash('admin123', salt);
  const creatorPasswordHash = await bcrypt.hash('creator123', salt);

  let admin = await User.findOne({ email: 'admin@demo.com' });
  if (!admin) {
    admin = await User.create({
      name: 'Rajesh Kumar (Platform Admin)',
      email: 'admin@demo.com',
      password: adminPasswordHash,
      role: 'admin',
      bio: 'CreatorHub System Supervisor & Platform Auditor',
    });
    console.log('Created Admin account: admin@demo.com / admin123');
  } else {
    admin.name = 'Rajesh Kumar (Platform Admin)';
    admin.role = 'admin';
    admin.password = adminPasswordHash;
    await admin.save();
    console.log('Updated existing Admin account to: Rajesh Kumar');
  }

  let creator1 = await User.findOne({ email: 'creator@demo.com' });
  if (creator1) {
    creator1.name = 'Aarav Sharma';
    creator1.role = 'creator';
    creator1.bio = 'Tech, Gadgets & Coding Content Creator';
    await creator1.save();
    console.log('Updated creator@demo.com to: Aarav Sharma');
  } else {
    creator1 = await User.create({
      name: 'Aarav Sharma',
      email: 'creator@demo.com',
      password: creatorPasswordHash,
      role: 'creator',
      bio: 'Tech, Gadgets & Coding Content Creator',
    });
  }

  let creator2 = await User.findOne({ email: 'sarah@demo.com' });
  if (creator2) {
    creator2.name = 'Priya Sharma';
    creator2.bio = 'Visual Designer & UI/UX Storyteller';
    await creator2.save();
    console.log('Updated sarah@demo.com to: Priya Sharma');
  } else {
    creator2 = await User.create({
      name: 'Priya Sharma',
      email: 'sarah@demo.com',
      password: creatorPasswordHash,
      role: 'creator',
      bio: 'Visual Designer & UI/UX Storyteller',
    });

    await Platform.create([
      {
        userId: creator2._id,
        platformName: 'Instagram',
        username: '@priyasharma_design',
        connectionStatus: 'Connected',
        followersCount: 34200,
      },
      {
        userId: creator2._id,
        platformName: 'LinkedIn',
        username: 'priyasharmadesign',
        connectionStatus: 'Connected',
        followersCount: 18900,
      },
    ]);

    await Post.create([
      {
        userId: creator2._id,
        title: 'Color Palettes that Convert in 2026',
        caption: 'A deep-dive into high-contrast accessible color tokens for modern SaaS interfaces. Save this post for your next Figma sprint! #design #uiux',
        platform: 'Instagram',
        contentType: 'Carousel',
        imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
        status: 'Published',
        scheduledDate: new Date(),
        likes: 2450,
        comments: 182,
        shares: 98,
      },
      {
        userId: creator2._id,
        title: 'Design Systems from Scratch: Component Architecture',
        caption: 'Why atomic design still matters for scalable frontends. Key principles every design lead should adopt early.',
        platform: 'LinkedIn',
        contentType: 'Post',
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60',
        status: 'Published',
        scheduledDate: new Date(),
        likes: 1890,
        comments: 145,
        shares: 112,
      },
    ]);
  }

  let creator3 = await User.findOne({ email: 'david@demo.com' });
  if (creator3) {
    creator3.name = 'Kabir Verma';
    creator3.bio = 'Tech Reviewer & 4K Gear Cinematographer';
    await creator3.save();
    console.log('Updated david@demo.com to: Kabir Verma');
  } else {
    creator3 = await User.create({
      name: 'Kabir Verma',
      email: 'david@demo.com',
      password: creatorPasswordHash,
      role: 'creator',
      bio: 'Tech Reviewer & 4K Gear Cinematographer',
    });

    await Platform.create([
      {
        userId: creator3._id,
        platformName: 'YouTube',
        username: 'KabirVermaTech',
        connectionStatus: 'Connected',
        followersCount: 88500,
      },
      {
        userId: creator3._id,
        platformName: 'Twitter',
        username: '@kabirverma_4k',
        connectionStatus: 'Connected',
        followersCount: 22400,
      },
    ]);

    await Post.create([
      {
        userId: creator3._id,
        title: 'Ultimate 2026 Camera Rig: Full Walkthrough',
        caption: 'Everything mounted on my Sony FX3 rig for documentary shoots: wireless follow focus, monitor, mic, and V-mount battery.',
        platform: 'YouTube',
        contentType: 'Video',
        imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=60',
        status: 'Published',
        scheduledDate: new Date(),
        likes: 5420,
        comments: 610,
        shares: 320,
      },
      {
        userId: creator3._id,
        title: 'Is Wireless Audio Ready for Serious Creators?',
        caption: '32-bit float audio transmitters tested in high RF interference environments. Full benchmark thread below.',
        platform: 'Twitter',
        contentType: 'Post',
        imageUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&auto=format&fit=crop&q=60',
        status: 'Published',
        scheduledDate: new Date(),
        likes: 950,
        comments: 84,
        shares: 43,
      },
    ]);
  }

  await Platform.updateMany(
    { username: '@sarahchen_design' },
    { $set: { username: '@priyasharma_design' } }
  );
  await Platform.updateMany(
    { username: 'sarahchendesign' },
    { $set: { username: 'priyasharmadesign' } }
  );
  await Platform.updateMany(
    { username: 'DavidMillerTech' },
    { $set: { username: 'KabirVermaTech' } }
  );
  await Platform.updateMany(
    { username: '@davidmiller_4k' },
    { $set: { username: '@kabirverma_4k' } }
  );
  await Platform.updateMany(
    { username: /alex/i },
    { $set: { username: '@aarav_sharma_official' } }
  );

  console.log('✅ Seeding & Indian Names Update complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
