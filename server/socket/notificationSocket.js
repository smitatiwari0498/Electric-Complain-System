const adminSockets  = new Map();
const userSockets   = new Map(); // mobile_number → socket.id

export default (io) => {
  io.on("connection", (socket) => {

    socket.on("register_admin", (adminId) => {
      adminSockets.set(String(adminId), socket.id);
    });

    // ← MOBILE NUMBER SE REGISTER
   socket.on("register_user", (mobile) => {
  console.log("register_user received:", mobile); // ← ADD
  userSockets.set(String(mobile), socket.id);
  console.log("userSockets map:", userSockets);   // ← ADD
});

    socket.on("disconnect", () => {
      adminSockets.forEach((sId, aId) => {
        if (sId === socket.id) adminSockets.delete(aId);
      });
      userSockets.forEach((sId, mob) => {
        if (sId === socket.id) userSockets.delete(mob);
      });
    });
  });

  io.getAdminSocket = (adminId) => adminSockets.get(String(adminId));
  io.getUserSocket  = (mobile)  => userSockets.get(String(mobile));
};