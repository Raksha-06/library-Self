const User = require("./User"); // Import User model

const createNotification = async (userId, type, message, extraData = {}) => {
  try {
    // Check if the user exists before creating the notification
    const userExists = await User.findById(userId);
    if (!userExists) {
      throw new Error("User not found");
    }

    // Proceed to create the notification
    const notification = new Notification({
      user: userId,
      type: type,
      message: message,
      extraData: extraData,
    });

    await notification.save();
    console.log("Notification created:", notification);
  } catch (err) {
    console.error("Error creating notification:", err);
  }
};
