interface EditMeetingPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditMeetingPage({
    params,
}: EditMeetingPageProps) {
    const { id } = await params;

    return (
        <div>
            <h2 className="text-xl font-semibold text-slate-800">
                Edit Meeting — Coming in Week 04
            </h2>

            <p className="mt-2 text-slate-600">
                Editing functionality for meeting {id} will be implemented in a
                future update.
            </p>
        </div>
    );
}