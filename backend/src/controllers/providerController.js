import ProviderProfile from "../models/Provider.js";

/**
 * GET /api/providers/me
 */
export const getMyProviderProfile = async (req, res) => {
  const profile = await ProviderProfile.findOne({ userId: req.user.id });

  if (!profile)
    return res.status(404).json({ message: "Profile not created" });

  res.json(profile);
};

/**
 * PUT /api/providers/me
 * (Update only – creation happens at register)
 */
export const updateProviderProfile = async (req, res) => {
  try {
    const profile = await ProviderProfile.findOneAndUpdate(
      { userId: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!profile)
      return res.status(404).json({ message: "Profile not found" });

    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getProviderByUserId = async (req, res) => {
  const profile = await ProviderProfile.findOne({
    userId: req.params.userId,
  });

  if (!profile) {
    return res.status(404).json({ message: "Provider not found" });
  }

  res.json(profile);
};