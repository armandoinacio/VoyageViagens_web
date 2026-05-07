import { model } from "mongoose";
import { IMember } from "../../../../../shared/utils/imember";
import { MemberSchema } from "../schema/member.schema";
export const MemberModel=model<IMember>('member',MemberSchema)