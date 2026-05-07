import { MemberCreateDTO } from "../../application/dtos/memberCreate.dto";
import { Member } from "../../domain/entities/member.entity";

export class MemberMapper {
    public static toDomain(raw: any): Member {
        return new Member(
            raw._id,
            raw.name,
            raw.photo,
            raw.role,
            raw.specialty,
            raw.phone,
            raw.email,         
            raw.languages,
            raw.bio,
            raw.createdAt,
            raw.updatedAt
        );
    }

    public static fromDTO(dto: MemberCreateDTO): Member {
        return new Member(
            "",
            dto.name,
            dto.photo,
            dto.role,
            dto.specialty,
            dto.phone,
            dto.email,
            dto.languages,
            dto.bio,
            new Date(),
            new Date()
        );
    }
}