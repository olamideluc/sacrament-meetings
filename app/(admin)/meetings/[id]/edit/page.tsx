import { notFound } from 'next/navigation';
import MeetingEditForm from '@/components/MeetingEditForm';
import { getMeetingById } from '@/lib/meetings-db';

interface EditMeetingPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditMeetingPage({
    params,
}: EditMeetingPageProps) {
    const { id } = await params;
    const meetingId = Number(id);

    if (!Number.isInteger(meetingId) || meetingId <= 0) {
        notFound();
    }

    const meeting = await getMeetingById(meetingId);

    if (!meeting) {
        notFound();
    }

    return <MeetingEditForm meeting={meeting} />;
}