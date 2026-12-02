
import { neon } from '@neondatabase/serverless';
import type { SacramentMeeting } from './types';

// Connect to the Neon PostgreSQL database
const sql = neon(process.env.POSTGRES_URL!);

// Number of meetings displayed per page
const ITEMS_PER_PAGE = 5;

// Retrieve meetings with optional search and pagination
export async function getMeetings(
    query: string = '',
    currentPage: number = 1
): Promise<SacramentMeeting[]> {
    const searchTerm = `%${query}%`;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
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

    return rows as unknown as SacramentMeeting[];
}

// Retrieve all meetings without pagination
export async function getAllMeetings(
    query: string = ''
): Promise<SacramentMeeting[]> {
    const searchTerm = `%${query}%`;

    const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
    ORDER BY date DESC
  `;

    return rows as unknown as SacramentMeeting[];
}

// Retrieve one meeting by date
export async function getMeetingByDate(
    date: string
): Promise<SacramentMeeting | null> {
    const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE date = ${date}
    LIMIT 1
  `;

    return (rows[0] as unknown as SacramentMeeting) ?? null;
}


// Calculate the total number of pages
export async function getMeetingsTotalPages(
    query: string = ''
): Promise<number> {
    const searchTerm = `%${query}%`;

    const rows = await sql`
    SELECT COUNT(*) FROM meetings
    WHERE
      presiding ILIKE ${searchTerm}
      OR conducting ILIKE ${searchTerm}
      OR meeting_type ILIKE ${searchTerm}
      OR speakers::text ILIKE ${searchTerm}
  `;

    return Math.ceil(Number(rows[0].count) / ITEMS_PER_PAGE);
}

// Retrieve one meeting by ID
export async function getMeetingById(
    id: number
): Promise<SacramentMeeting | null> {
    const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE id = ${id}
  `;

    return (rows[0] as unknown as SacramentMeeting) ?? null;
}

// Insert a new meeting
export async function addMeeting(
    data: Omit<SacramentMeeting, 'id'>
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
            ${data.date},
            ${data.meetingType},
            ${data.presiding},
            ${data.conducting},
            ARRAY(
                SELECT jsonb_array_elements_text(
                    ${JSON.stringify(data.announcements ?? [])}::jsonb
                )
            ),
            ${JSON.stringify(data.openingHymn)}::jsonb,
            ${data.openingPrayer},
            ${JSON.stringify(data.wardBusiness)}::jsonb,
            ${data.stakeBusiness},
            ${JSON.stringify(data.sacramentHymn)}::jsonb,
            ${JSON.stringify(data.speakers)}::jsonb,
            ${JSON.stringify(data.closingHymn)}::jsonb,
            ${data.closingPrayer}
        )
        RETURNING
            id,
            to_char(date, 'YYYY-MM-DD') AS "date",
            meeting_type AS "meetingType",
            presiding,
            conducting,
            announcements,
            opening_hymn AS "openingHymn",
            opening_prayer AS "openingPrayer",
            ward_business AS "wardBusiness",
            stake_business AS "stakeBusiness",
            sacrament_hymn AS "sacramentHymn",
            speakers,
            closing_hymn AS "closingHymn",
            closing_prayer AS "closingPrayer"
    `;

    return rows[0] as unknown as SacramentMeeting;
}

// Update an existing meeting
export async function updateMeeting(
    id: number,
    updates: Partial<SacramentMeeting>
): Promise<SacramentMeeting | null> {
    const existingMeeting = await getMeetingById(id);

    if (!existingMeeting) {
        return null;
    }

    const meeting = {
        ...existingMeeting,
        ...updates,
    };

    const rows = await sql`
        UPDATE meetings
        SET
            date = ${meeting.date},
            meeting_type = ${meeting.meetingType},
            presiding = ${meeting.presiding},
            conducting = ${meeting.conducting},
            announcements = ARRAY(
                SELECT jsonb_array_elements_text(
                    ${JSON.stringify(meeting.announcements ?? [])}::jsonb
                )
            ),
            opening_hymn = ${JSON.stringify(meeting.openingHymn)}::jsonb,
            opening_prayer = ${meeting.openingPrayer},
            ward_business = ${JSON.stringify(meeting.wardBusiness)}::jsonb,
            stake_business = ${meeting.stakeBusiness},
            sacrament_hymn = ${JSON.stringify(meeting.sacramentHymn)}::jsonb,
            speakers = ${JSON.stringify(meeting.speakers)}::jsonb,
            closing_hymn = ${JSON.stringify(meeting.closingHymn)}::jsonb,
            closing_prayer = ${meeting.closingPrayer}
        WHERE id = ${id}
        RETURNING
            id,
            to_char(date, 'YYYY-MM-DD') AS "date",
            meeting_type AS "meetingType",
            presiding,
            conducting,
            announcements,
            opening_hymn AS "openingHymn",
            opening_prayer AS "openingPrayer",
            ward_business AS "wardBusiness",
            stake_business AS "stakeBusiness",
            sacrament_hymn AS "sacramentHymn",
            speakers,
            closing_hymn AS "closingHymn",
            closing_prayer AS "closingPrayer"
    `;

    return (rows[0] as unknown as SacramentMeeting) ?? null;
}

// Delete a meeting
export async function deleteMeeting(id: number): Promise<boolean> {
    const rows = await sql`
        DELETE FROM meetings
        WHERE id = ${id}
        RETURNING id
    `;

    return rows.length > 0;
}

