import mongoose, { Document, Schema } from "mongoose";
import { sevenDaysFromNow } from "../../../util/date-time";

export interface SessionDocument{
    userId: mongoose.Types.ObjectId;
    userAgent?: String;
    expiredAt:Date;
    createdAt: Date;
}

const sessionSchema = new Schema<SessionDocument>({
    userId:{
        type: Schema.Types.ObjectId,
        required: true
    },
    userAgent: {
        type: String,
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now(),
    },
    expiredAt: {
        type: Date,
        required: true,
        default:  sevenDaysFromNow
    }
});

const SessionModel = mongoose.model<SessionDocument>("session", sessionSchema);

export default SessionModel;