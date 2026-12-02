import { getAllMeetings } from "@/lib/meeting-db";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query") || "";

    const meetings = await getAllMeetings(query);

    return Response.json(meetings);
}