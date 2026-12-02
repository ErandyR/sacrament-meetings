
'use client';

import { useActionState, useState } from 'react';
import type { SacramentMeeting, MeetingType } from '@/lib/types';
import type { ActionState } from '@/lib/actions';

type MeetingAction = (
    previousState: ActionState,
    formData: FormData
) => Promise<ActionState>;

interface MeetingFormProps {
    action: MeetingAction;
    initialData?: SacramentMeeting;
    meetingId?: number;
    submitLabel: string;
}

function FieldError({
    id,
    message,
}: {
    id: string;
    message?: string;
}) {
    return (
        <p
            id={id}
            aria-live="polite"
            className="mt-1 text-sm text-red-700"
        >
            {message ?? ''}
        </p>
    );
}

const meetingTypes: { value: MeetingType; label: string }[] = [
    { value: 'regular', label: 'Regular' },
    { value: 'testimony', label: 'Testimony' },
    { value: 'stake', label: 'Stake' },
    { value: 'general', label: 'General' },
];

export default function MeetingForm({
    action,
    initialData,
    meetingId,
    submitLabel,
}: MeetingFormProps) {
    const [state, formAction, isPending] = useActionState(action, {});

    const [announcements, setAnnouncements] = useState<string[]>(
        initialData?.announcements ?? []
    );

    const [openingHymn, setOpeningHymn] = useState(
        initialData?.openingHymn ?? { number: 1, title: '' }
    );

    const [wardBusiness, setWardBusiness] = useState(
        initialData?.wardBusiness ?? []
    );

    const [stakeBusiness, setStakeBusiness] = useState(
        initialData?.stakeBusiness ?? false
    );

    const [sacramentHymn, setSacramentHymn] = useState(
        initialData?.sacramentHymn ?? { number: 1, title: '' }
    );

    const [speakers, setSpeakers] = useState(
        initialData?.speakers ?? []
    );

    const [closingHymn, setClosingHymn] = useState(
        initialData?.closingHymn ?? { number: 1, title: '' }
    );

    const getError = (field: string) => state.errors?.[field]?.[0];

    const inputClass =
        'mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

    const labelClass = 'block text-sm font-semibold text-gray-800';

    return (
        <form action={formAction} className="space-y-8">
            {meetingId !== undefined && (
                <input type="hidden" name="id" value={meetingId} />
            )}

            <input
                type="hidden"
                name="announcements"
                value={JSON.stringify(announcements)}
            />
            <input
                type="hidden"
                name="openingHymn"
                value={JSON.stringify(openingHymn)}
            />
            <input
                type="hidden"
                name="wardBusiness"
                value={JSON.stringify(wardBusiness)}
            />
            <input
                type="hidden"
                name="stakeBusiness"
                value={stakeBusiness ? 'true' : 'false'}
            />
            <input
                type="hidden"
                name="sacramentHymn"
                value={JSON.stringify(sacramentHymn)}
            />
            <input
                type="hidden"
                name="speakers"
                value={JSON.stringify(speakers)}
            />
            <input
                type="hidden"
                name="closingHymn"
                value={JSON.stringify(closingHymn)}
            />

            {state.message && (
                <p
                    role="alert"
                    className="rounded-lg bg-red-50 p-4 text-sm text-red-800"
                >
                    {state.message}
                </p>
            )}

            {/* Basic meeting information */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Meeting Information
                </h2>

                <div>
                    <label htmlFor="date" className={labelClass}>
                        Meeting Date
                    </label>
                    <input
                        id="date"
                        name="date"
                        type="date"
                        defaultValue={initialData?.date ?? ''}
                        aria-invalid={Boolean(getError('date'))}
                        aria-describedby="date-error"
                        className={inputClass}
                    />
                    <FieldError id="date-error" message={getError('date')} />
                </div>

                <div>
                    <label htmlFor="meetingType" className={labelClass}>
                        Meeting Type
                    </label>
                    <select
                        id="meetingType"
                        name="meetingType"
                        defaultValue={initialData?.meetingType ?? 'regular'}
                        className={inputClass}
                    >
                        {meetingTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="presiding" className={labelClass}>
                        Presiding
                    </label>
                    <input
                        id="presiding"
                        name="presiding"
                        type="text"
                        defaultValue={initialData?.presiding ?? ''}
                        aria-invalid={Boolean(getError('presiding'))}
                        aria-describedby="presiding-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="presiding-error"
                        message={getError('presiding')}
                    />
                </div>

                <div>
                    <label htmlFor="conducting" className={labelClass}>
                        Conducting
                    </label>
                    <input
                        id="conducting"
                        name="conducting"
                        type="text"
                        defaultValue={initialData?.conducting ?? ''}
                        aria-invalid={Boolean(getError('conducting'))}
                        aria-describedby="conducting-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="conducting-error"
                        message={getError('conducting')}
                    />
                </div>
            </section>

            {/* Announcements */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Announcements
                </h2>

                {announcements.map((announcement, index) => (
                    <div key={index} className="flex gap-2">
                        <label
                            htmlFor={`announcement-${index}`}
                            className="sr-only"
                        >
                            Announcement {index + 1}
                        </label>
                        <input
                            id={`announcement-${index}`}
                            value={announcement}
                            onChange={(event) =>
                                setAnnouncements((current) =>
                                    current.map((item, itemIndex) =>
                                        itemIndex === index
                                            ? event.target.value
                                            : item
                                    )
                                )
                            }
                            className={inputClass}
                        />
                        <button
                            type="button"
                            onClick={() =>
                                setAnnouncements((current) =>
                                    current.filter(
                                        (_, itemIndex) => itemIndex !== index
                                    )
                                )
                            }
                            className="rounded-lg border border-red-300 px-3 text-sm text-red-700 hover:bg-red-50"
                            aria-label={`Remove announcement ${index + 1}`}
                        >
                            Remove
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={() =>
                        setAnnouncements((current) => [...current, ''])
                    }
                    className="font-semibold text-blue-700 hover:underline"
                >
                    + Add announcement
                </button>
            </section>

            {/* Opening hymn and prayer */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Opening
                </h2>

                <div>
                    <label htmlFor="openingHymnNumber" className={labelClass}>
                        Opening Hymn Number
                    </label>
                    <input
                        id="openingHymnNumber"
                        type="number"
                        min="1"
                        value={openingHymn.number}
                        onChange={(event) =>
                            setOpeningHymn((current) => ({
                                ...current,
                                number: Number(event.target.value),
                            }))
                        }
                        aria-invalid={Boolean(getError('openingHymn.number'))}
                        aria-describedby="openingHymnNumber-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="openingHymnNumber-error"
                        message={getError('openingHymn.number')}
                    />
                </div>

                <div>
                    <label htmlFor="openingHymnTitle" className={labelClass}>
                        Opening Hymn Title
                    </label>
                    <input
                        id="openingHymnTitle"
                        value={openingHymn.title}
                        onChange={(event) =>
                            setOpeningHymn((current) => ({
                                ...current,
                                title: event.target.value,
                            }))
                        }
                        aria-invalid={Boolean(getError('openingHymn.title'))}
                        aria-describedby="openingHymnTitle-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="openingHymnTitle-error"
                        message={getError('openingHymn.title')}
                    />
                </div>

                <div>
                    <label htmlFor="openingPrayer" className={labelClass}>
                        Opening Prayer
                    </label>
                    <input
                        id="openingPrayer"
                        name="openingPrayer"
                        defaultValue={initialData?.openingPrayer ?? ''}
                        aria-invalid={Boolean(getError('openingPrayer'))}
                        aria-describedby="openingPrayer-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="openingPrayer-error"
                        message={getError('openingPrayer')}
                    />
                </div>
            </section>

            {/* Ward business */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Ward Business
                </h2>

                {wardBusiness.map((item, index) => (
                    <div key={index} className="flex gap-2">
                        <label
                            htmlFor={`wardBusiness-${index}`}
                            className="sr-only"
                        >
                            Ward business item {index + 1}
                        </label>
                        <input
                            id={`wardBusiness-${index}`}
                            value={item.description}
                            onChange={(event) =>
                                setWardBusiness((current) =>
                                    current.map((entry, itemIndex) =>
                                        itemIndex === index
                                            ? { description: event.target.value }
                                            : entry
                                    )
                                )
                            }
                            aria-invalid={Boolean(
                                getError(`wardBusiness.${index}.description`)
                            )}
                            aria-describedby={`wardBusiness-${index}-error`}
                            className={inputClass}
                        />
                        <button
                            type="button"
                            onClick={() =>
                                setWardBusiness((current) =>
                                    current.filter(
                                        (_, itemIndex) => itemIndex !== index
                                    )
                                )
                            }
                            className="rounded-lg border border-red-300 px-3 text-sm text-red-700 hover:bg-red-50"
                            aria-label={`Remove ward business item ${index + 1}`}
                        >
                            Remove
                        </button>
                        <FieldError
                            id={`wardBusiness-${index}-error`}
                            message={getError(
                                `wardBusiness.${index}.description`
                            )}
                        />
                    </div>
                ))}

                <button
                    type="button"
                    onClick={() =>
                        setWardBusiness((current) => [
                            ...current,
                            { description: '' },
                        ])
                    }
                    className="font-semibold text-blue-700 hover:underline"
                >
                    + Add ward business
                </button>

                <div className="flex items-center gap-3 pt-2">
                    <input
                        id="stakeBusiness"
                        type="checkbox"
                        checked={stakeBusiness}
                        onChange={(event) =>
                            setStakeBusiness(event.target.checked)
                        }
                        className="h-4 w-4"
                    />
                    <label
                        htmlFor="stakeBusiness"
                        className="text-sm font-semibold text-gray-800"
                    >
                        Include stake business
                    </label>
                </div>
            </section>

            {/* Sacrament hymn */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Sacrament
                </h2>

                <div>
                    <label htmlFor="sacramentHymnNumber" className={labelClass}>
                        Sacrament Hymn Number
                    </label>
                    <input
                        id="sacramentHymnNumber"
                        type="number"
                        min="1"
                        value={sacramentHymn.number}
                        onChange={(event) =>
                            setSacramentHymn((current) => ({
                                ...current,
                                number: Number(event.target.value),
                            }))
                        }
                        aria-invalid={Boolean(getError('sacramentHymn.number'))}
                        aria-describedby="sacramentHymnNumber-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="sacramentHymnNumber-error"
                        message={getError('sacramentHymn.number')}
                    />
                </div>

                <div>
                    <label htmlFor="sacramentHymnTitle" className={labelClass}>
                        Sacrament Hymn Title
                    </label>
                    <input
                        id="sacramentHymnTitle"
                        value={sacramentHymn.title}
                        onChange={(event) =>
                            setSacramentHymn((current) => ({
                                ...current,
                                title: event.target.value,
                            }))
                        }
                        aria-invalid={Boolean(getError('sacramentHymn.title'))}
                        aria-describedby="sacramentHymnTitle-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="sacramentHymnTitle-error"
                        message={getError('sacramentHymn.title')}
                    />
                </div>
            </section>

            {/* Speakers and musical numbers */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Speakers and Musical Numbers
                </h2>

                {speakers.map((speaker, index) => (
                    <div
                        key={index}
                        className="space-y-3 rounded-lg border border-gray-200 p-4"
                    >
                        <div>
                            <label
                                htmlFor={`speaker-name-${index}`}
                                className={labelClass}
                            >
                                Name
                            </label>
                            <input
                                id={`speaker-name-${index}`}
                                value={speaker.name}
                                onChange={(event) =>
                                    setSpeakers((current) =>
                                        current.map((item, itemIndex) =>
                                            itemIndex === index
                                                ? {
                                                    ...item,
                                                    name: event.target.value,
                                                }
                                                : item
                                        )
                                    )
                                }
                                aria-invalid={Boolean(
                                    getError(`speakers.${index}.name`)
                                )}
                                aria-describedby={`speaker-name-${index}-error`}
                                className={inputClass}
                            />
                            <FieldError
                                id={`speaker-name-${index}-error`}
                                message={getError(`speakers.${index}.name`)}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor={`speaker-topic-${index}`}
                                className={labelClass}
                            >
                                Topic or Description
                            </label>
                            <input
                                id={`speaker-topic-${index}`}
                                value={speaker.topic}
                                onChange={(event) =>
                                    setSpeakers((current) =>
                                        current.map((item, itemIndex) =>
                                            itemIndex === index
                                                ? {
                                                    ...item,
                                                    topic: event.target.value,
                                                }
                                                : item
                                        )
                                    )
                                }
                                aria-invalid={Boolean(
                                    getError(`speakers.${index}.topic`)
                                )}
                                aria-describedby={`speaker-topic-${index}-error`}
                                className={inputClass}
                            />
                            <FieldError
                                id={`speaker-topic-${index}-error`}
                                message={getError(`speakers.${index}.topic`)}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor={`speaker-type-${index}`}
                                className={labelClass}
                            >
                                Type
                            </label>
                            <select
                                id={`speaker-type-${index}`}
                                value={speaker.type}
                                onChange={(event) =>
                                    setSpeakers((current) =>
                                        current.map((item, itemIndex) =>
                                            itemIndex === index
                                                ? {
                                                    ...item,
                                                    type: event.target.value as
                                                        | 'speaker'
                                                        | 'musical-number',
                                                }
                                                : item
                                        )
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="speaker">Speaker</option>
                                <option value="musical-number">
                                    Musical Number
                                </option>
                            </select>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setSpeakers((current) =>
                                    current.filter(
                                        (_, itemIndex) => itemIndex !== index
                                    )
                                )
                            }
                            className="text-sm font-semibold text-red-700 hover:underline"
                        >
                            Remove
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={() =>
                        setSpeakers((current) => [
                            ...current,
                            { name: '', topic: '', type: 'speaker' },
                        ])
                    }
                    className="font-semibold text-blue-700 hover:underline"
                >
                    + Add speaker or musical number
                </button>
            </section>

            {/* Closing hymn and prayer */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold text-gray-900">
                    Closing
                </h2>

                <div>
                    <label htmlFor="closingHymnNumber" className={labelClass}>
                        Closing Hymn Number
                    </label>
                    <input
                        id="closingHymnNumber"
                        type="number"
                        min="1"
                        value={closingHymn.number}
                        onChange={(event) =>
                            setClosingHymn((current) => ({
                                ...current,
                                number: Number(event.target.value),
                            }))
                        }
                        aria-invalid={Boolean(getError('closingHymn.number'))}
                        aria-describedby="closingHymnNumber-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="closingHymnNumber-error"
                        message={getError('closingHymn.number')}
                    />
                </div>

                <div>
                    <label htmlFor="closingHymnTitle" className={labelClass}>
                        Closing Hymn Title
                    </label>
                    <input
                        id="closingHymnTitle"
                        value={closingHymn.title}
                        onChange={(event) =>
                            setClosingHymn((current) => ({
                                ...current,
                                title: event.target.value,
                            }))
                        }
                        aria-invalid={Boolean(getError('closingHymn.title'))}
                        aria-describedby="closingHymnTitle-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="closingHymnTitle-error"
                        message={getError('closingHymn.title')}
                    />
                </div>

                <div>
                    <label htmlFor="closingPrayer" className={labelClass}>
                        Closing Prayer
                    </label>
                    <input
                        id="closingPrayer"
                        name="closingPrayer"
                        defaultValue={initialData?.closingPrayer ?? ''}
                        aria-invalid={Boolean(getError('closingPrayer'))}
                        aria-describedby="closingPrayer-error"
                        className={inputClass}
                    />
                    <FieldError
                        id="closingPrayer-error"
                        message={getError('closingPrayer')}
                    />
                </div>
            </section>

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-lg bg-blue-800 px-6 py-3 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Saving...' : submitLabel}
            </button>
        </form>
    );
}
