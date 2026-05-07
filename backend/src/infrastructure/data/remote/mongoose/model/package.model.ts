import { model } from "mongoose";
import { IPackage } from "../../../../../shared/utils/ipackage";
import { packageSchema } from "../schema/package.schema";

export const PackageModel=model<IPackage>('Package',packageSchema)