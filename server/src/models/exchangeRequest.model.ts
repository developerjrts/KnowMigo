import mongoose, {
  type HydratedDocument,
  type InferSchemaType,
} from "mongoose";

const exchangeRequestSchema = new mongoose.Schema(
  {
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    skillToLearn: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
    },

    skillOffered: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
    },

    message: {
      type: String,
      trim: true,
      maxLength: 500,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "cancelled"],
      default: "pending",
    },

    respondedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Incoming requests
exchangeRequestSchema.index({
  recipient: 1,
  status: 1,
  createdAt: -1,
});

// Outgoing requests
exchangeRequestSchema.index({
  requester: 1,
  status: 1,
  createdAt: -1,
});

// Prevent duplicate pending requests, including concurrent submissions.
exchangeRequestSchema.index(
  {
    requester: 1,
    recipient: 1,
    skillToLearn: 1,
    skillOffered: 1,
  },
  {
    unique: true,
    partialFilterExpression: { status: "pending" },
    name: "unique_pending_exchange_request",
  },
);

export type IExchangeRequest = HydratedDocument<
  InferSchemaType<typeof exchangeRequestSchema>
>;

const exchangeRequestModel = mongoose.model(
  "ExchangeRequest",
  exchangeRequestSchema,
);

export default exchangeRequestModel;
