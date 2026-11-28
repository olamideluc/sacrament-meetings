'use client';

import { useActionState } from 'react';
import { createMeeting, type MeetingFormState } from '@/lib/actions';

const initialState: MeetingFormState = {};

function FieldError({ errors }: { errors?: string[] }) {
    if (!errors?.length) return null;

    return (
        <p className="mt-1 text-sm text-red-600">
            {errors[0]}
        </p>
    );
}

export default function NewMeetingPage() {
    const [state, formAction, isPending] = useActionState(
        createMeeting,
        initialState,
    );

    return (
        <form action={formAction} className="max-w-3xl space-y-8">
            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-xl font-semibold text-blue-900">
                    Create Sacrament Meeting
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium">
                            Meeting Date
                        </label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="date-error"
                        />
                        <div id="date-error" aria-live="polite">
                            <FieldError errors={state.errors?.date} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="meetingType" className="block text-sm font-medium">
                            Meeting Type
                        </label>
                        <select
                            id="meetingType"
                            name="meetingType"
                            required
                            defaultValue="regular"
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="meetingType-error"
                        >
                            <option value="regular">Regular</option>
                            <option value="testimony">Testimony</option>
                            <option value="stake">Stake</option>
                            <option value="general">General</option>
                            <option value="special">Special</option>
                        </select>
                        <div id="meetingType-error" aria-live="polite">
                            <FieldError errors={state.errors?.meetingType} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="presiding" className="block text-sm font-medium">
                            Presiding
                        </label>
                        <input
                            id="presiding"
                            name="presiding"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="presiding-error"
                        />
                        <div id="presiding-error" aria-live="polite">
                            <FieldError errors={state.errors?.presiding} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="conducting" className="block text-sm font-medium">
                            Conducting
                        </label>
                        <input
                            id="conducting"
                            name="conducting"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="conducting-error"
                        />
                        <div id="conducting-error" aria-live="polite">
                            <FieldError errors={state.errors?.conducting} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-blue-900">
                    Announcements and Business
                </h2>

                <div className="space-y-5">
                    <div>
                        <label htmlFor="announcements" className="block text-sm font-medium">
                            Announcements
                        </label>
                        <textarea
                            id="announcements"
                            name="announcements"
                            rows={3}
                            placeholder="Enter one announcement per line"
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="announcements-error"
                        />
                        <div id="announcements-error" aria-live="polite">
                            <FieldError errors={state.errors?.announcements} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="wardBusiness" className="block text-sm font-medium">
                            Ward Business
                        </label>
                        <textarea
                            id="wardBusiness"
                            name="wardBusiness"
                            rows={3}
                            placeholder="Enter one ward business item per line"
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="wardBusiness-error"
                        />
                        <div id="wardBusiness-error" aria-live="polite">
                            <FieldError errors={state.errors?.wardBusiness} />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="stakeBusiness"
                                name="stakeBusiness"
                                className="h-4 w-4"
                                aria-describedby="stakeBusiness-error"
                            />
                            <label
                                htmlFor="stakeBusiness"
                                className="text-sm font-medium"
                            >
                                Include stake business
                            </label>
                        </div>

                        <div id="stakeBusiness-error" aria-live="polite">
                            <FieldError errors={state.errors?.stakeBusiness} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-blue-900">
                    Opening
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="openingHymnNumber" className="block text-sm font-medium">
                            Opening Hymn Number
                        </label>
                        <input
                            type="number"
                            id="openingHymnNumber"
                            name="openingHymnNumber"
                            min="1"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="openingHymnNumber-error"
                        />
                        <div id="openingHymnNumber-error" aria-live="polite">
                            <FieldError errors={state.errors?.openingHymnNumber} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="openingHymnTitle" className="block text-sm font-medium">
                            Opening Hymn Title
                        </label>
                        <input
                            id="openingHymnTitle"
                            name="openingHymnTitle"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="openingHymnTitle-error"
                        />
                        <div id="openingHymnTitle-error" aria-live="polite">
                            <FieldError errors={state.errors?.openingHymnTitle} />
                        </div>
                    </div>

                    <div className="sm:col-span-2">
                        <label htmlFor="openingPrayer" className="block text-sm font-medium">
                            Opening Prayer
                        </label>
                        <input
                            id="openingPrayer"
                            name="openingPrayer"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="openingPrayer-error"
                        />
                        <div id="openingPrayer-error" aria-live="polite">
                            <FieldError errors={state.errors?.openingPrayer} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-blue-900">
                    Sacrament
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="sacramentHymnNumber" className="block text-sm font-medium">
                            Sacrament Hymn Number
                        </label>
                        <input
                            type="number"
                            id="sacramentHymnNumber"
                            name="sacramentHymnNumber"
                            min="1"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="sacramentHymnNumber-error"
                        />
                        <div id="sacramentHymnNumber-error" aria-live="polite">
                            <FieldError errors={state.errors?.sacramentHymnNumber} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="sacramentHymnTitle" className="block text-sm font-medium">
                            Sacrament Hymn Title
                        </label>
                        <input
                            id="sacramentHymnTitle"
                            name="sacramentHymnTitle"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="sacramentHymnTitle-error"
                        />
                        <div id="sacramentHymnTitle-error" aria-live="polite">
                            <FieldError errors={state.errors?.sacramentHymnTitle} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-blue-900">
                    Speakers and Musical Numbers
                </h2>

                <label htmlFor="speakers" className="block text-sm font-medium">
                    Speakers and Musical Numbers
                </label>
                <textarea
                    id="speakers"
                    name="speakers"
                    rows={5}
                    placeholder={'Enter one per line:\nJohn Smith | Faith in Christ | speaker\nYouth Choir | Musical Number | musical-number'}
                    className="mt-1 w-full rounded-md border border-slate-300 p-2"
                    aria-describedby="speakers-error"
                />
                <p className="mt-1 text-xs text-slate-500">
                    Format: Name | Topic | Type. Type must be speaker or musical-number.
                </p>
                <div id="speakers-error" aria-live="polite">
                    <FieldError errors={state.errors?.speakers} />
                </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-blue-900">
                    Closing
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="closingHymnNumber" className="block text-sm font-medium">
                            Closing Hymn Number
                        </label>
                        <input
                            type="number"
                            id="closingHymnNumber"
                            name="closingHymnNumber"
                            min="1"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="closingHymnNumber-error"
                        />
                        <div id="closingHymnNumber-error" aria-live="polite">
                            <FieldError errors={state.errors?.closingHymnNumber} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="closingHymnTitle" className="block text-sm font-medium">
                            Closing Hymn Title
                        </label>
                        <input
                            id="closingHymnTitle"
                            name="closingHymnTitle"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="closingHymnTitle-error"
                        />
                        <div id="closingHymnTitle-error" aria-live="polite">
                            <FieldError errors={state.errors?.closingHymnTitle} />
                        </div>
                    </div>

                    <div className="sm:col-span-2">
                        <label htmlFor="closingPrayer" className="block text-sm font-medium">
                            Closing Prayer
                        </label>
                        <input
                            id="closingPrayer"
                            name="closingPrayer"
                            required
                            className="mt-1 w-full rounded-md border border-slate-300 p-2"
                            aria-describedby="closingPrayer-error"
                        />
                        <div id="closingPrayer-error" aria-live="polite">
                            <FieldError errors={state.errors?.closingPrayer} />
                        </div>
                    </div>
                </div>
            </section>

            {state.message && (
                <p className="text-sm text-red-600" aria-live="polite">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={isPending}
                className="rounded-md bg-blue-900 px-6 py-3 font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isPending ? 'Creating Meeting...' : 'Create Meeting'}
            </button>
        </form>
    );
}