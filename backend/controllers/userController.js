const User = require("../models/User");

// ✅ Update Medical Profile
exports.updateMedicalProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.medicalProfile = req.body; // ✅ Update medical profile
    await user.save();

    res.json(user); // ✅ Send updated user data
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
