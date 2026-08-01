import {
  categories as initialCategories,
  challenges as initialChallenges,
  demoAccounts,
  organizations as initialOrganizations,
  participations as initialParticipations,
  projects as initialProjects,
  users as initialUsers,
} from "./mockDatabase.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

const database = {
  categories: clone(initialCategories),
  challenges: clone(initialChallenges),
  organizations: clone(initialOrganizations),
  participations: clone(initialParticipations),
  projects: clone(initialProjects),
  users: clone(initialUsers),
};

const wait = (milliseconds = 180) =>
  new Promise((resolve) => globalThis.setTimeout(resolve, milliseconds));

const nextId = (items) =>
  items.reduce((highest, item) => Math.max(highest, Number(item.id) || 0), 0) + 1;

const toComparableId = (value) => String(value);

const findById = (items, id) =>
  items.find((item) => toComparableId(item.id) === toComparableId(id));

const removeById = (items, id) => {
  const index = items.findIndex(
    (item) => toComparableId(item.id) === toComparableId(id),
  );
  if (index >= 0) items.splice(index, 1);
};

const parseScalar = (value) => {
  if (typeof value !== "string") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  if (value.trim() !== "" && !Number.isNaN(Number(value))) return Number(value);
  return value;
};

const bodyToObject = (body) => {
  if (!body) return {};
  if (!(body instanceof FormData)) return { ...body };

  const result = {};
  for (const [key, rawValue] of body.entries()) {
    const value =
      typeof File !== "undefined" && rawValue instanceof File
        ? rawValue
        : parseScalar(rawValue);
    if (Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = Array.isArray(result[key])
        ? [...result[key], value]
        : [result[key], value];
    } else {
      result[key] = value;
    }
  }
  return result;
};

const ensureArray = (value) => {
  if (value === undefined || value === null || value === "") return [];
  return Array.isArray(value) ? value : [value];
};

const categoryList = (ids) =>
  ensureArray(ids)
    .map((id) => findById(database.categories, id))
    .filter(Boolean)
    .map(clone);

const getCurrentUser = (currentUser) => {
  if (!currentUser?.id) return null;
  return findById(database.users, currentUser.id) || currentUser;
};

const getOrganizationId = (currentUser) =>
  currentUser?.organizationId ||
  currentUser?.organization?.id ||
  currentUser?.ong?.id ||
  null;

const enrichParticipation = (participation) => {
  const user = findById(database.users, participation.userId);
  const challenge = findById(database.challenges, participation.challengeId);
  return {
    ...participation,
    userFirstName: participation.userFirstName || user?.firstName || "",
    userLastName: participation.userLastName || user?.lastName || "",
    userEmail: participation.userEmail || user?.email || "",
    challengeName: participation.challengeName || challenge?.name || "",
    challengeDescription:
      participation.challengeDescription || challenge?.description || "",
    challengePoints:
      participation.challengePoints || challenge?.pointsReward || 0,
    challenge: challenge ? clone(challenge) : null,
  };
};

const updateProjectCounters = () => {
  database.projects.forEach((project) => {
    const projectChallenges = database.challenges.filter(
      (challenge) =>
        toComparableId(challenge.projectId) === toComparableId(project.id),
    );
    project.challengesCount = projectChallenges.length;
    project.totalChallenges = projectChallenges.length;
    project.participantsCount = database.participations.filter((participation) =>
      projectChallenges.some(
        (challenge) =>
          toComparableId(challenge.id) ===
          toComparableId(participation.challengeId),
      ),
    ).length;
    project.pendingValidations = database.participations.filter(
      (participation) =>
        projectChallenges.some(
          (challenge) =>
            toComparableId(challenge.id) ===
            toComparableId(participation.challengeId),
        ) && participation.validationStatus?.includes("PENDING"),
    ).length;
  });
};

const createObjectUrl = (file, fallback) => {
  if (typeof File === "undefined" || !(file instanceof File)) return fallback;
  try {
    return URL.createObjectURL(file);
  } catch {
    return fallback;
  }
};

const requireItem = (item, message) => {
  if (!item) throw new Error(message);
  return item;
};

export async function mockApi(endpoint, options = {}, currentUser = null) {
  await wait();

  const method = (options.method || "GET").toUpperCase();
  const payload = bodyToObject(options.body);
  const user = getCurrentUser(currentUser);
  const cleanEndpoint = endpoint.split("?")[0];

  if (cleanEndpoint === "/auth/login" && method === "POST") {
    const account = demoAccounts.find(
      (item) =>
        item.email.toLowerCase() === String(payload.email || "").toLowerCase() &&
        item.password === payload.password,
    );
    if (!account) throw new Error("Credenciales de demostración incorrectas");

    return {
      user: clone(requireItem(findById(database.users, account.userId), "Usuario no encontrado")),
      accessToken: `demo-access-${account.userId}`,
      refreshToken: `demo-refresh-${account.userId}`,
    };
  }

  if (cleanEndpoint === "/auth/logout" && method === "POST") return null;
  if (cleanEndpoint === "/auth/verify" && method === "POST") return clone(user);
  if (cleanEndpoint.startsWith("/auth/register")) {
    throw new Error("El registro está desactivado en la versión de demostración");
  }

  if (cleanEndpoint === "/categories" && method === "GET") {
    return clone(database.categories);
  }

  const categoryMatch = cleanEndpoint.match(/^\/categories\/(\d+)$/);
  if (categoryMatch && method === "GET") {
    return clone(requireItem(findById(database.categories, categoryMatch[1]), "Categoría no encontrada"));
  }

  if (cleanEndpoint === "/users/me" && method === "GET") {
    return clone(requireItem(user, "Inicia sesión para consultar el perfil"));
  }

  if (cleanEndpoint === "/users" && method === "GET") {
    return clone(database.users);
  }

  if (cleanEndpoint === "/users" && method === "POST") {
    throw new Error("La creación de usuarios está desactivada en la demo");
  }

  const userImageMatch = cleanEndpoint.match(/^\/users\/(\d+)\/image$/);
  if (userImageMatch && ["PATCH", "PUT"].includes(method)) {
    const target = requireItem(findById(database.users, userImageMatch[1]), "Usuario no encontrado");
    target.userImgUrl = createObjectUrl(payload.image, target.userImgUrl);
    return clone(target);
  }

  const userVerifyMatch = cleanEndpoint.match(/^\/users\/(\d+)\/verify$/);
  if (userVerifyMatch && method === "PATCH") {
    const target = requireItem(findById(database.users, userVerifyMatch[1]), "Usuario no encontrado");
    target.verified = true;
    if (target.organization) target.organization.isVerified = true;
    if (target.ong) target.ong.isVerified = true;
    return clone(target);
  }

  const userMatch = cleanEndpoint.match(/^\/users\/(\d+)$/);
  if (userMatch) {
    const target = requireItem(findById(database.users, userMatch[1]), "Usuario no encontrado");
    if (method === "GET") return clone(target);
    if (method === "PUT") {
      Object.assign(target, payload);
      return clone(target);
    }
    if (method === "DELETE") {
      if (toComparableId(target.id) === "1") {
        throw new Error("La cuenta administradora de la demo no se puede eliminar");
      }
      removeById(database.users, target.id);
      return null;
    }
  }

  if (cleanEndpoint === "/organizations" && method === "GET") {
    return clone(database.organizations);
  }

  if (cleanEndpoint === "/organizations" && method === "POST") {
    const organization = {
      id: nextId(database.organizations),
      organizationName: payload.organizationName || payload.name || "Nueva organización",
      name: payload.organizationName || payload.name || "Nueva organización",
      description: payload.description || "",
      location: payload.location || payload.city || "",
      verified: false,
      isVerified: false,
      image: null,
      createdAt: new Date().toISOString(),
      members: [],
    };
    database.organizations.push(organization);
    return clone(organization);
  }

  const organizationVerifyMatch = cleanEndpoint.match(/^\/organizations\/(\d+)\/verify$/);
  if (organizationVerifyMatch && method === "PATCH") {
    const organization = requireItem(
      findById(database.organizations, organizationVerifyMatch[1]),
      "Organización no encontrada",
    );
    organization.verified = true;
    organization.isVerified = true;
    organization.members.forEach((member) => {
      const memberUser = findById(database.users, member.id);
      if (memberUser) {
        memberUser.verified = true;
        if (memberUser.organization) memberUser.organization.isVerified = true;
        if (memberUser.ong) memberUser.ong.isVerified = true;
      }
    });
    return clone(organization);
  }

  const organizationMatch = cleanEndpoint.match(/^\/organizations\/(\d+)$/);
  if (organizationMatch) {
    const organization = requireItem(
      findById(database.organizations, organizationMatch[1]),
      "Organización no encontrada",
    );
    if (method === "GET") return clone(organization);
    if (method === "PUT") {
      Object.assign(organization, payload);
      organization.name = organization.organizationName || organization.name;
      return clone(organization);
    }
    if (method === "DELETE") {
      removeById(database.organizations, organization.id);
      return null;
    }
  }

  if (cleanEndpoint === "/projects/admin/all" && method === "GET") {
    updateProjectCounters();
    return clone(database.projects);
  }

  if (cleanEndpoint === "/projects/my-organization" && method === "GET") {
    const organizationId = getOrganizationId(user);
    updateProjectCounters();
    return clone(
      database.projects.filter(
        (project) =>
          toComparableId(project.organizationId) === toComparableId(organizationId),
      ),
    );
  }

  if (cleanEndpoint === "/projects" && method === "GET") {
    updateProjectCounters();
    return clone(
      database.projects.filter((project) => project.isVerified && project.isActive),
    );
  }

  if (cleanEndpoint === "/projects" && method === "POST") {
    const selectedCategories = categoryList(payload.categoryIds);
    const imageUrl = createObjectUrl(payload.image, "/images/BannerHome.jpg");
    const project = {
      id: nextId(database.projects),
      projectName: payload.projectName || payload.title || "Nuevo proyecto",
      title: payload.projectName || payload.title || "Nuevo proyecto",
      description: payload.description || "",
      ownerId: user?.id || null,
      organizationId: getOrganizationId(user),
      categories: selectedCategories,
      category: selectedCategories[0] || null,
      status: "Activo",
      isVerified: true,
      verified: true,
      isActive: true,
      startDate: payload.startDate || "",
      endDate: payload.endDate || "",
      city: payload.city || "",
      latitude: payload.latitude || 0,
      longitude: payload.longitude || 0,
      createdAt: new Date().toISOString().slice(0, 10),
      challengesCount: 0,
      totalChallenges: 0,
      participantsCount: 0,
      pendingValidations: 0,
      projectImageUrl: imageUrl,
    };
    database.projects.push(project);
    return clone(project);
  }

  const projectVerifyMatch = cleanEndpoint.match(/^\/projects\/(\d+)\/verify$/);
  if (projectVerifyMatch && method === "PATCH") {
    const project = requireItem(findById(database.projects, projectVerifyMatch[1]), "Proyecto no encontrado");
    project.isVerified = true;
    project.verified = true;
    project.isActive = true;
    project.status = "Activo";
    return clone(project);
  }

  const projectMatch = cleanEndpoint.match(/^\/projects\/(\d+)$/);
  if (projectMatch) {
    const project = requireItem(findById(database.projects, projectMatch[1]), "Proyecto no encontrado");
    if (method === "GET") {
      updateProjectCounters();
      return clone(project);
    }
    if (method === "PUT") {
      Object.assign(project, payload);
      project.title = project.projectName || project.title;
      if (payload.categoryIds) {
        project.categories = categoryList(payload.categoryIds);
        project.category = project.categories[0] || null;
      }
      return clone(project);
    }
    if (method === "DELETE") {
      const challengeIds = database.challenges
        .filter(
          (challenge) =>
            toComparableId(challenge.projectId) === toComparableId(project.id),
        )
        .map((challenge) => toComparableId(challenge.id));
      database.participations = database.participations.filter(
        (participation) =>
          !challengeIds.includes(toComparableId(participation.challengeId)),
      );
      database.challenges = database.challenges.filter(
        (challenge) =>
          toComparableId(challenge.projectId) !== toComparableId(project.id),
      );
      removeById(database.projects, project.id);
      return null;
    }
  }

  if (cleanEndpoint === "/challenges/admin/all" && method === "GET") {
    return clone(database.challenges);
  }

  if (cleanEndpoint === "/challenges/my-organization" && method === "GET") {
    const organizationId = getOrganizationId(user);
    const projectIds = database.projects
      .filter((project) => toComparableId(project.organizationId) === toComparableId(organizationId))
      .map((project) => toComparableId(project.id));
    return clone(
      database.challenges.filter((challenge) =>
        projectIds.includes(toComparableId(challenge.projectId)),
      ),
    );
  }

  const challengesByProjectMatch = cleanEndpoint.match(/^\/challenges\/project\/(\d+)$/);
  if (challengesByProjectMatch && method === "GET") {
    return clone(
      database.challenges.filter(
        (challenge) =>
          toComparableId(challenge.projectId) ===
          toComparableId(challengesByProjectMatch[1]),
      ),
    );
  }

  if (cleanEndpoint === "/challenges" && method === "GET") {
    return clone(
      database.challenges.filter((challenge) => challenge.status === "Activo"),
    );
  }

  if (cleanEndpoint === "/challenges" && method === "POST") {
    const selectedCategories = categoryList(payload.categoryIds);
    const project = findById(database.projects, payload.projectId);
    const organization = findById(database.organizations, project?.organizationId);
    const challenge = {
      id: nextId(database.challenges),
      uniqueId:
        payload.uniqueId ||
        globalThis.crypto?.randomUUID?.() ||
        String(Date.now()),
      projectId: Number(payload.projectId),
      projectName: project?.projectName || "Proyecto",
      organizationName: organization?.organizationName || "Organización",
      organizationAvatar: organization?.image || null,
      name: payload.name || "Nuevo reto",
      title: payload.name || "Nuevo reto",
      description: payload.description || "",
      categories: selectedCategories,
      status: "Activo",
      startDate: payload.startDate || "",
      endDate: payload.endDate || payload.startDate || "",
      createdAt: new Date().toISOString().slice(0, 10),
      locationName: payload.locationName || project?.city || "",
      address: payload.locationName || project?.city || "",
      location: payload.locationName || project?.city || "",
      challengeLatitude: payload.challengeLatitude || 0,
      challengeLongitude: payload.challengeLongitude || 0,
      challengeImageUrl: createObjectUrl(payload.image, "/images/ChallengeBanner.jpg"),
      participantsCount: 0,
      pendingValidations: 0,
      completedTasks: 0,
      totalTasks: 1,
      pointsReward: Number(payload.pointsReward) || 1,
      points: Number(payload.pointsReward) || 1,
      reward: `${Number(payload.pointsReward) || 1} puntos`,
      participationRequirements: payload.participationRequirements || "",
      instructions: ensureArray(payload.instructions).flatMap((instruction) =>
        String(instruction)
          .split(/\n|;/)
          .map((item) => item.trim())
          .filter(Boolean),
      ),
      requiredPhotos: Number(payload.requiredPhotos) || 0,
      requiresDescription: Boolean(payload.requiresDescription),
      isGeolocationRequired: Boolean(payload.isGeolocationRequired),
      requiredEvidence: {
        photosCount: Number(payload.requiredPhotos) || 0,
        geolocationRequired: Boolean(payload.isGeolocationRequired),
        descriptionRequired: Boolean(payload.requiresDescription),
      },
    };
    database.challenges.push(challenge);
    updateProjectCounters();
    return clone(challenge);
  }

  const challengeImageMatch = cleanEndpoint.match(/^\/challenges\/(\d+)\/image$/);
  if (challengeImageMatch && method === "PUT") {
    const challenge = requireItem(findById(database.challenges, challengeImageMatch[1]), "Reto no encontrado");
    challenge.challengeImageUrl = createObjectUrl(payload.image, challenge.challengeImageUrl);
    return clone(challenge);
  }

  const challengeMatch = cleanEndpoint.match(/^\/challenges\/(\d+)$/);
  if (challengeMatch) {
    const challenge = requireItem(findById(database.challenges, challengeMatch[1]), "Reto no encontrado");
    if (method === "GET") return clone(challenge);
    if (method === "PUT") {
      Object.assign(challenge, payload);
      challenge.title = challenge.name || challenge.title;
      if (payload.categoryIds) challenge.categories = categoryList(payload.categoryIds);
      return clone(challenge);
    }
    if (method === "DELETE") {
      database.participations = database.participations.filter(
        (participation) =>
          toComparableId(participation.challengeId) !== toComparableId(challenge.id),
      );
      removeById(database.challenges, challenge.id);
      updateProjectCounters();
      return null;
    }
  }

  if (cleanEndpoint === "/participations" && method === "GET") {
    return clone(database.participations.map(enrichParticipation));
  }

  if (cleanEndpoint === "/participations/me" && method === "GET") {
    if (!user) return [];
    return clone(
      database.participations
        .filter(
          (participation) =>
            toComparableId(participation.userId) === toComparableId(user.id),
        )
        .map(enrichParticipation),
    );
  }

  if (cleanEndpoint === "/participations/pending/ong" && method === "GET") {
    return clone(
      database.participations
        .filter(
          (participation) =>
            participation.validationStatus === "PENDING_ONG_VALIDATION",
        )
        .map(enrichParticipation),
    );
  }

  if (cleanEndpoint === "/participations/pending/admin" && method === "GET") {
    return clone(
      database.participations
        .filter(
          (participation) =>
            participation.validationStatus === "PENDING_ADMIN_VALIDATION",
        )
        .map(enrichParticipation),
    );
  }

  const startParticipationMatch = cleanEndpoint.match(/^\/participations\/challenge\/(\d+)\/start$/);
  if (startParticipationMatch && method === "POST") {
    const signedInUser = requireItem(user, "Inicia sesión para participar");
    const challenge = requireItem(findById(database.challenges, startParticipationMatch[1]), "Reto no encontrado");
    const existing = database.participations.find(
      (participation) =>
        toComparableId(participation.userId) === toComparableId(signedInUser.id) &&
        toComparableId(participation.challengeId) === toComparableId(challenge.id),
    );
    if (existing) return clone(enrichParticipation(existing));

    const participation = {
      id: nextId(database.participations),
      userId: signedInUser.id,
      challengeId: challenge.id,
      userFirstName: signedInUser.firstName,
      userLastName: signedInUser.lastName,
      userEmail: signedInUser.email,
      challengeName: challenge.name,
      challengeDescription: challenge.description,
      challengePoints: challenge.pointsReward,
      pointsEarned: 0,
      completionStatus: "IN_PROGRESS",
      validationStatus: "NOT_SUBMITTED",
      createdAt: new Date().toISOString(),
      completionDate: null,
    };
    database.participations.push(participation);
    challenge.participantsCount = (challenge.participantsCount || 0) + 1;
    updateProjectCounters();
    return clone(participation);
  }

  const participationByChallengeMatch = cleanEndpoint.match(/^\/participations\/challenge\/(\d+)$/);
  if (participationByChallengeMatch && method === "GET") {
    return clone(
      database.participations
        .filter(
          (participation) =>
            toComparableId(participation.challengeId) ===
            toComparableId(participationByChallengeMatch[1]),
        )
        .map(enrichParticipation),
    );
  }

  const completeParticipationMatch = cleanEndpoint.match(/^\/participations\/(\d+)\/complete$/);
  if (completeParticipationMatch && method === "POST") {
    const participation = requireItem(findById(database.participations, completeParticipationMatch[1]), "Participación no encontrada");
    participation.completionStatus = "COMPLETED";
    participation.validationStatus = "PENDING_ONG_VALIDATION";
    participation.completionDate = new Date().toISOString();
    Object.assign(participation, payload);
    updateProjectCounters();
    return clone(enrichParticipation(participation));
  }

  const validationMatch = cleanEndpoint.match(/^\/participations\/(\d+)\/validate\/(ong|admin)$/);
  if (validationMatch && method === "PATCH") {
    const participation = requireItem(findById(database.participations, validationMatch[1]), "Participación no encontrada");
    if (validationMatch[2] === "ong") {
      participation.validationStatus = "PENDING_ADMIN_VALIDATION";
    } else {
      participation.validationStatus = "VALIDATED_BY_ADMIN";
      participation.pointsEarned = participation.challengePoints || 0;
    }
    updateProjectCounters();
    return clone(enrichParticipation(participation));
  }

  const rejectionMatch = cleanEndpoint.match(/^\/participations\/(\d+)\/reject\/(ong|admin)$/);
  if (rejectionMatch && method === "PATCH") {
    const participation = requireItem(findById(database.participations, rejectionMatch[1]), "Participación no encontrada");
    participation.validationStatus =
      rejectionMatch[2] === "ong" ? "REJECTED_BY_ONG" : "REJECTED_BY_ADMIN";
    participation.rejectionReason = payload.reason || "Sin motivo especificado";
    updateProjectCounters();
    return clone(enrichParticipation(participation));
  }

  const participationMatch = cleanEndpoint.match(/^\/participations\/(\d+)$/);
  if (participationMatch) {
    const participation = requireItem(findById(database.participations, participationMatch[1]), "Participación no encontrada");
    if (method === "GET") return clone(enrichParticipation(participation));
    if (method === "DELETE") {
      removeById(database.participations, participation.id);
      updateProjectCounters();
      return null;
    }
  }

  throw new Error(`Endpoint mock no implementado: ${method} ${cleanEndpoint}`);
}
