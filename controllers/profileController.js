const profileModel = require("../models/profileModel");

function validId(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}

function validateProfile(body) {
  const { name, email, professional_title } = body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof professional_title !== "string" || !professional_title.trim()
  ) {
    return "Name, email and professional_title are required.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  return null;
}

async function getAll(req, res, next) {
  try {
    const profiles = await profileModel.getAllProfiles(req.query.title);
    res.status(200).json(profiles);
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    if (!validId(req.params.id)) {
      const error = new Error("ID must be a positive integer.");
      error.status = 400;
      throw error;
    }

    const profile = await profileModel.getProfileById(Number(req.params.id));
    if (!profile) {
      const error = new Error("Profile not found.");
      error.status = 404;
      throw error;
    }

    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const validationError = validateProfile(req.body);
    if (validationError) {
      const error = new Error(validationError);
      error.status = 400;
      throw error;
    }

    const profile = await profileModel.createProfile({
      name: req.body.name.trim(),
      email: req.body.email.trim(),
      professional_title: req.body.professional_title.trim(),
      bio: req.body.bio
    });

    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    if (!validId(req.params.id)) {
      const error = new Error("ID must be a positive integer.");
      error.status = 400;
      throw error;
    }

    const validationError = validateProfile(req.body);
    if (validationError) {
      const error = new Error(validationError);
      error.status = 400;
      throw error;
    }

    const profile = await profileModel.updateProfile(
      Number(req.params.id),
      {
        name: req.body.name.trim(),
        email: req.body.email.trim(),
        professional_title: req.body.professional_title.trim(),
        bio: req.body.bio
      }
    );

    if (!profile) {
      const error = new Error("Profile not found.");
      error.status = 404;
      throw error;
    }

    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    if (!validId(req.params.id)) {
      const error = new Error("ID must be a positive integer.");
      error.status = 400;
      throw error;
    }

    const deleted = await profileModel.deleteProfile(Number(req.params.id));
    if (!deleted) {
      const error = new Error("Profile not found.");
      error.status = 404;
      throw error;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getOne, create, update, remove };