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
    _meeting: Omit<SacramentMeeting, 'id'>,
): Promise<SacramentMeeting> {
    throw new Error('Not implemented yet');
}

export async function updateMeeting(
    _id: number,
    _meeting: Partial<SacramentMeeting>,
): Promise<SacramentMeeting | null> {
    throw new Error('Not implemented yet');
}

export async function deleteMeeting(_id: number): Promise<boolean> {
    throw new Error('Not implemented yet');
}