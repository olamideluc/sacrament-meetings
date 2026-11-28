import { neon } from '@neondatabase/serverless';
import type { SacramentMeeting } from './types';

const sql = neon(process.env.DATABASE_URL!);

export async function getMeetings(
    query?: string,
    currentPage: number = 1,
): Promise<SacramentMeeting[]> {
    const ITEMS_PER_PAGE = 5;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;
    const searchTerm = query ? `%${query}%` : '%';

    const rows = await sql`
    SELECT
      *,
      TO_CHAR(date, 'YYYY-MM-DD') AS meeting_date
    FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
    ORDER BY date DESC
    LIMIT ${ITEMS_PER_PAGE}
    OFFSET ${offset}
  `;

    return rows.map((row) => ({
        id: Number(row.id),
        date: String(row.meeting_date),
        meetingType: row.meeting_type,
        presiding: row.presiding,
        conducting: row.conducting,
        announcements: row.announcements ?? [],
        openingHymn: row.opening_hymn,
        openingPrayer: row.opening_prayer,
        wardBusiness: row.ward_business ?? [],
        stakeBusiness: row.stake_business,
        sacramentHymn: row.sacrament_hymn,
        speakers: row.speakers ?? [],
        closingHymn: row.closing_hymn,
        closingPrayer: row.closing_prayer,
    })) as SacramentMeeting[];
}

export async function getMeetingsByDate(
    date: string,
): Promise<SacramentMeeting[]> {
    const rows = await sql`
    SELECT
      *,
      TO_CHAR(date, 'YYYY-MM-DD') AS meeting_date
    FROM meetings
    WHERE date = ${date}
    ORDER BY date DESC
  `;

    return rows.map((row) => ({
        id: Number(row.id),
        date: String(row.meeting_date),
        meetingType: row.meeting_type,
        presiding: row.presiding,
        conducting: row.conducting,
        announcements: row.announcements ?? [],
        openingHymn: row.opening_hymn,
        openingPrayer: row.opening_prayer,
        wardBusiness: row.ward_business ?? [],
        stakeBusiness: row.stake_business,
        sacramentHymn: row.sacrament_hymn,
        speakers: row.speakers ?? [],
        closingHymn: row.closing_hymn,
        closingPrayer: row.closing_prayer,
    })) as SacramentMeeting[];
}

export async function getMeetingsTotalPages(
    query?: string,
): Promise<number> {
    const searchTerm = query ? `%${query}%` : '%';

    const rows = await sql`
    SELECT COUNT(*) AS total
    FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
  `;

    const total = Number(rows[0].total);
    return Math.ceil(total / 5);
}

export async function getMeetingById(
    id: number,
): Promise<SacramentMeeting | null> {
    const rows = await sql`
    SELECT
      *,
      TO_CHAR(date, 'YYYY-MM-DD') AS meeting_date
    FROM meetings
    WHERE id = ${id}
  `;

    if (rows.length === 0) {
        return null;
    }

    const row = rows[0];

    return {
        id: Number(row.id),
        date: String(row.meeting_date),
        meetingType: row.meeting_type,
        presiding: row.presiding,
        conducting: row.conducting,
        announcements: row.announcements ?? [],
        openingHymn: row.opening_hymn,
        openingPrayer: row.opening_prayer,
        wardBusiness: row.ward_business ?? [],
        stakeBusiness: row.stake_business,
        sacramentHymn: row.sacrament_hymn,
        speakers: row.speakers ?? [],
        closingHymn: row.closing_hymn,
        closingPrayer: row.closing_prayer,
    } as SacramentMeeting;
}

export async function addMeeting(
    meeting: Omit<SacramentMeeting, 'id'>,
): Promise<SacramentMeeting> {
    const rows = await sql`
        INSERT INTO meetings (
            date,
            meeting_type,
            presiding,
            conducting,
            announcements,
            opening_hymn,
            opening_prayer,
            ward_business,
            stake_business,
            sacrament_hymn,
            speakers,
            closing_hymn,
            closing_prayer
        )
        VALUES (
            ${meeting.date},
            ${meeting.meetingType},
            ${meeting.presiding},
            ${meeting.conducting},
            ARRAY(
                SELECT jsonb_array_elements_text(
                    ${JSON.stringify(meeting.announcements ?? [])}::jsonb
                )
            ),
            ${JSON.stringify(meeting.openingHymn)}::jsonb,
            ${meeting.openingPrayer},
            ${JSON.stringify(meeting.wardBusiness)}::jsonb,
            ${meeting.stakeBusiness},
            ${JSON.stringify(meeting.sacramentHymn)}::jsonb,
            ${JSON.stringify(meeting.speakers)}::jsonb,
            ${JSON.stringify(meeting.closingHymn)}::jsonb,
            ${meeting.closingPrayer}
        )
        RETURNING
            *,
            TO_CHAR(date, 'YYYY-MM-DD') AS meeting_date
    `;

    const row = rows[0];

    return {
        id: Number(row.id),
        date: String(row.meeting_date),
        meetingType: row.meeting_type,
        presiding: row.presiding,
        conducting: row.conducting,
        announcements: row.announcements ?? [],
        openingHymn: row.opening_hymn,
        openingPrayer: row.opening_prayer,
        wardBusiness: row.ward_business ?? [],
        stakeBusiness: row.stake_business,
        sacramentHymn: row.sacrament_hymn,
        speakers: row.speakers ?? [],
        closingHymn: row.closing_hymn,
        closingPrayer: row.closing_prayer,
    } as SacramentMeeting;
}

export async function updateMeeting(
    id: number,
    meeting: Partial<SacramentMeeting>,
): Promise<SacramentMeeting | null> {
    const rows = await sql`
        UPDATE meetings
        SET
            date = COALESCE(${meeting.date ?? null}, date),
            meeting_type = COALESCE(${meeting.meetingType ?? null}, meeting_type),
            presiding = COALESCE(${meeting.presiding ?? null}, presiding),
            conducting = COALESCE(${meeting.conducting ?? null}, conducting),
            announcements = CASE
                WHEN ${meeting.announcements !== undefined}
                THEN ARRAY(
                    SELECT jsonb_array_elements_text(
                        ${JSON.stringify(meeting.announcements ?? [])}::jsonb
                    )
                )
                ELSE announcements
            END,
            opening_hymn = COALESCE(
                ${meeting.openingHymn ? JSON.stringify(meeting.openingHymn) : null}::jsonb,
                opening_hymn
            ),
            opening_prayer = COALESCE(${meeting.openingPrayer ?? null}, opening_prayer),
            ward_business = COALESCE(
                ${meeting.wardBusiness ? JSON.stringify(meeting.wardBusiness) : null}::jsonb,
                ward_business
            ),
            stake_business = COALESCE(${meeting.stakeBusiness ?? null}, stake_business),
            sacrament_hymn = COALESCE(
                ${meeting.sacramentHymn ? JSON.stringify(meeting.sacramentHymn) : null}::jsonb,
                sacrament_hymn
            ),
            speakers = COALESCE(
                ${meeting.speakers ? JSON.stringify(meeting.speakers) : null}::jsonb,
                speakers
            ),
            closing_hymn = COALESCE(
                ${meeting.closingHymn ? JSON.stringify(meeting.closingHymn) : null}::jsonb,
                closing_hymn
            ),
            closing_prayer = COALESCE(${meeting.closingPrayer ?? null}, closing_prayer)
        WHERE id = ${id}
        RETURNING
            *,
            TO_CHAR(date, 'YYYY-MM-DD') AS meeting_date
    `;

    if (rows.length === 0) {
        return null;
    }

    const row = rows[0];

    return {
        id: Number(row.id),
        date: String(row.meeting_date),
        meetingType: row.meeting_type,
        presiding: row.presiding,
        conducting: row.conducting,
        announcements: row.announcements ?? [],
        openingHymn: row.opening_hymn,
        openingPrayer: row.opening_prayer,
        wardBusiness: row.ward_business ?? [],
        stakeBusiness: row.stake_business,
        sacramentHymn: row.sacrament_hymn,
        speakers: row.speakers ?? [],
        closingHymn: row.closing_hymn,
        closingPrayer: row.closing_prayer,
    } as SacramentMeeting;
}

export async function deleteMeeting(id: number): Promise<boolean> {
    const rows = await sql`
        DELETE FROM meetings
        WHERE id = ${id}
        RETURNING id
    `;

    return rows.length > 0;
}