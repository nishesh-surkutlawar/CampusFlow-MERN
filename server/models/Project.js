/**
 * Mongoose Schema blueprint for MongoDB persistence in MERN deployments.
 */

const projectSchemaDefinition = {
  title: { type: "String", required: true, trim: true },
  stack: { type: ["String"], required: true },
  status: {
    type: "String",
    enum: ["Planned", "In Progress", "Completed"],
    default: "In Progress",
  },
  priority: {
    type: "String",
    enum: ["Low", "Medium", "High"],
    default: "Medium",
  },
  ownerEmail: { type: "String", required: true },
  createdAt: { type: "Date", default: "Date.now" },
};

module.exports = { projectSchemaDefinition };
