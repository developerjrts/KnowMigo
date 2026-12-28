import mongoose, {
  type HydratedDocument,
  type InferSchemaType,
} from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    exchangeRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ExchangeRequest",
      required: true,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 2000,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

messageSchema.index({ exchangeRequest: 1, createdAt: 1 });
messageSchema.index({ recipient: 1, readAt: 1 });

export type IMessage = HydratedDocument<InferSchemaType<typeof messageSchema>>;

const messageModel = mongoose.model("Message", messageSchema);

export default messageModel;
