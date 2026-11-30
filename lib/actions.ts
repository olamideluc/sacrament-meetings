'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
    addMeeting,
    updateMeeting as updateMeetingInDB,
    deleteMeeting as deleteMeetingFromDB,
} from './meetings-db';
import { auth } from '@/auth';

async function requireAuthentication() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }
}

const MeetingFormSchema = z.object({
    date: z.iso.date('Please enter a valid meeting date.'),
    meetingType: z.enum([
        'testimony',
        'regular',
        'stake',
        'general',
        'special',
    ]),
    presiding: z.string().min(1, 'Please enter the presiding person.'),
    conducting: z.string().min(1, 'Please enter the conducting person.'),
    announcements: z.string(),
    openingHymnNumber: z.coerce.number().int().positive(),
    openingHymnTitle: z.string().min(1, 'Enter the opening hymn title.'),
    openingPrayer: z.string().min(1, 'Enter the opening prayer.'),
    wardBusiness: z.string(),
    stakeBusiness: z.boolean(),
    sacramentHymnNumber: z.coerce.number().int().positive(),
    sacramentHymnTitle: z.string().min(1, 'Enter the sacrament hymn title.'),
    speakers: z.string().refine(
        (value) =>
            value.trim() === '' ||
            value
                .split(/\r?\n/)
                .filter((line) => line.trim() !== '')
                .every((line) => {
                    const parts = line.split('|').map((part) => part.trim());

                    return (
                        parts.length === 3 &&
                        parts[0].length > 0 &&
                        parts[1].length > 0 &&
                        ['speaker', 'musical-number'].includes(parts[2])
                    );
                }),
        {
            message:
                'Each entry must follow: Name | Topic | speaker or musical-number.',
        }
    ),
    closingHymnNumber: z.coerce.number().int().positive(),
    closingHymnTitle: z.string().min(1, 'Enter the closing hymn title.'),
    closingPrayer: z.string().min(1, 'Enter the closing prayer.'),
});

export type MeetingFormState = {
    errors?: Record<string, string[]>;
    message?: string;
};

function getMeetingFormData(formData: FormData) {
    const rawData = {
        date: formData.get('date'),
        meetingType: formData.get('meetingType'),
        presiding: formData.get('presiding'),
        conducting: formData.get('conducting'),
        announcements: formData.get('announcements') ?? '',
        openingHymnNumber: formData.get('openingHymnNumber'),
        openingHymnTitle: formData.get('openingHymnTitle'),
        openingPrayer: formData.get('openingPrayer'),
        wardBusiness: formData.get('wardBusiness') ?? '',
        stakeBusiness: formData.get('stakeBusiness') === 'on',
        sacramentHymnNumber: formData.get('sacramentHymnNumber'),
        sacramentHymnTitle: formData.get('sacramentHymnTitle'),
        speakers: formData.get('speakers') ?? '',
        closingHymnNumber: formData.get('closingHymnNumber'),
        closingHymnTitle: formData.get('closingHymnTitle'),
        closingPrayer: formData.get('closingPrayer'),
    };

    return MeetingFormSchema.safeParse(rawData);
}

function convertMeetingData(data: z.infer<typeof MeetingFormSchema>) {
    const speakers = data.speakers
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const [name, topic, type] = line.split('|').map((part) => part.trim());

            return {
                name,
                topic,
                type: type as 'speaker' | 'musical-number',
            };
        });

    return {
        date: data.date,
        meetingType: data.meetingType,
        presiding: data.presiding,
        conducting: data.conducting,
        announcements: data.announcements
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
        openingHymn: {
            number: data.openingHymnNumber,
            title: data.openingHymnTitle,
        },
        openingPrayer: data.openingPrayer,
        wardBusiness: data.wardBusiness
            .split('\n')
            .map((description) => description.trim())
            .filter(Boolean)
            .map((description) => ({ description })),
        stakeBusiness: data.stakeBusiness,
        sacramentHymn: {
            number: data.sacramentHymnNumber,
            title: data.sacramentHymnTitle,
        },
        speakers,
        closingHymn: {
            number: data.closingHymnNumber,
            title: data.closingHymnTitle,
        },
        closingPrayer: data.closingPrayer,
    };
}

export async function createMeeting(
    _prevState: MeetingFormState,
    formData: FormData,
): Promise<MeetingFormState> {
    await requireAuthentication();
    const validatedFields = getMeetingFormData(formData);

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Please correct the errors below.',
        };
    }

    const meeting = convertMeetingData(validatedFields.data);

    try {
        await addMeeting(meeting);
    } catch (error) {
        console.error('Error creating meeting:', error);
        throw new Error(
            'Failed to create meeting. Please try again later.'
        );
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}

export async function updateMeeting(
    id: number,
    _prevState: MeetingFormState,
    formData: FormData,
): Promise<MeetingFormState> {
    await requireAuthentication();
    const validatedFields = getMeetingFormData(formData);

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Please correct the errors below.',
        };
    }

    const meeting = convertMeetingData(validatedFields.data);

    let updatedMeeting;

    try {
        updatedMeeting = await updateMeetingInDB(id, meeting);
    } catch (error) {
        console.error('Error updating meeting:', error);
        throw new Error(
            'Failed to update meeting. Please try again later.'
        );
    }

    if (!updatedMeeting) {
        return {
            message: 'Meeting not found. It may have already been deleted.',
        };
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}

export async function deleteMeeting(formData: FormData) {
    await requireAuthentication();
    const id = Number(formData.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
        throw new Error('Invalid meeting ID.');
    }

    try {
        await deleteMeetingFromDB(id);
    } catch (error) {
        console.error('Error deleting meeting:', error);
        throw new Error(
            'Failed to delete meeting. Please try again later.'
        );
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}