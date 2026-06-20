export default (req, res, next) => {
  const {
    firstName,
    mobile_number,
    email,
    zone_name,
    type_name,
    description,
    priority
  } = req.body;

  if (!firstName?.trim())
    return res.status(400).json({ message: "First Name is required" });

  if (!mobile_number?.trim())
    return res.status(400).json({ message: "Mobile number is required" });

  if (!zone_name?.trim())
    return res.status(400).json({ message: "Zone is required" });

  if (!type_name?.trim())
    return res.status(400).json({ message: "Complaint Type is required" });

  if (
    email &&
    !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)
  ) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  const allowedPriorities = ["Low", "Medium", "High", "Critical"];
  if (priority && !allowedPriorities.includes(priority)) {
    return res.status(400).json({
      message: "Priority must be Low, Medium, High, or Critical"
    });
  }

  if (firstName.length > 50)
    return res.status(400).json({ message: "First Name too long" });

  if (description && description.length > 500)
    return res.status(400).json({ message: "Description too long" });

  next();
};