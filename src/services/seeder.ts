import { api } from "./api";
import { UserProfile } from "@/constants";
import { MOCK_USERS, MOCK_PROJECTS, MOCK_UPDATES } from "./extendedMockData";

export const seedInitialData = async (currentUser: UserProfile) => {
  try {
    // Check if projects already exist
    const existingProjects = await api.getProjects();
    if (existingProjects.length > 5) {
      console.log("Database already seeded with enough data.");
      return;
    }

    console.log("Seeding initial data...");

    // 1. Seed Mock Users
    for (const userData of MOCK_USERS) {
      try {
        // Only try to get/create if it's the current user or if we might have admin rights
        // Otherwise, we'll just skip and rely on denormalized data in projects
        if (userData.uid === currentUser.uid) {
          try {
            await api.getUser(userData.uid);
          } catch (err) {
            await api.createUser({
              ...userData,
              photoURL: `https://i.pravatar.cc/150?u=${userData.uid}`,
              createdAt: new Date().toISOString(),
            });
          }
        }
      } catch (err) {
        // Silently skip if we can't create/read other users
        console.warn(`Could not seed user ${userData.uid}:`, err);
      }
    }

    // 2. Seed Projects
    const createdProjectMap: Record<string, string> = {};
    
    for (const projectData of MOCK_PROJECTS) {
      try {
        const { id: mockId, ...data } = projectData;
        
        // Randomly add current user as a supporter to some projects
        const supporters = [...(data.supporters || [])];
        if (Math.random() > 0.5 && !supporters.includes(currentUser.uid)) {
          supporters.push(currentUser.uid);
        }

        // If not admin, we must be the owner to create the project
        const ownerId = currentUser.role === "admin" ? data.ownerId : currentUser.uid;
        const ownerName = currentUser.role === "admin" ? data.ownerName : currentUser.displayName;

        const createdProject = await api.createProject({
          ...data,
          supporters,
          ownerId,
          ownerName,
        });
        
        createdProjectMap[mockId!] = createdProject.id;
      } catch (err) {
        console.warn(`Could not seed project ${projectData.id}:`, err);
      }
    }

    // 3. Seed Updates
    for (const updateData of MOCK_UPDATES) {
      try {
        const realProjectId = createdProjectMap[updateData.projectId!];
        if (realProjectId) {
          await api.createUpdate(realProjectId, {
            ...updateData,
            timestamp: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
          });
        }
      } catch (err) {
        console.warn(`Could not seed update for project ${updateData.projectId}:`, err);
      }
    }

    // 4. Add some "Edge Case" data
    // Only try to create other users if we're an admin
    if (currentUser.role === "admin") {
      try {
        await api.createUser({
          uid: "inactive-user",
          displayName: "John Doe (Inactive)",
          email: "john.doe@example.com",
          bio: "Joined but never did anything.",
          role: "public",
          createdAt: new Date(Date.now() - 20000000000).toISOString(),
        });
      } catch (err) {
        // Skip if no permission
      }
    }

    console.log("Seeding completed successfully.");
  } catch (err) {
    console.error("Error seeding data:", err);
  }
};
