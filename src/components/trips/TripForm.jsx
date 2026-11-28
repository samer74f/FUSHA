import { useState } from "react";
import { Link } from "react-router-dom";
import { getActionErrorMessage, tripTypes } from "./tripText";
import "../../pages/trips/CreateTrip.css";

function formatDateTimeForInput(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  const offsetInMilliseconds = date.getTimezoneOffset() * 60 * 1000;
  const localTime = new Date(date.getTime() - offsetInMilliseconds);
  return localTime.toISOString().slice(0, 16);
}

function readDateTime(formData, name) {
  const day = formData.get(name + "_day");
  const month = formData.get(name + "_month");
  const year = formData.get(name + "_year");
  const time = formData.get(name + "_time");
  if (!day || !month || !year || !time) return "";

  const date = year.padStart(4, "0") + "-" + month + "-" + day.padStart(2, "0");
  const calendarDate = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(calendarDate.getTime()) || calendarDate.toISOString().slice(0, 10) !== date) return "";
  return date + "T" + time;
}

function TripScheduleFields({ name, heading, initialDateTime, text }) {
  const [initialDate, initialTime] = initialDateTime.split("T");
  const [year, month, day] = initialDate.split("-");

  return (
    <fieldset className="trip-schedule-fields">
      <legend>{heading}</legend>
      <div className="trip-date-fields">
        <label>
          {text.scheduleDay}
          <input name={name + "_day"} type="number" min="1" max="31" inputMode="numeric"
            defaultValue={day ? Number(day) : undefined} required />
        </label>
        <label>
          {text.scheduleMonth}
          <select name={name + "_month"} aria-label={text.scheduleMonth} defaultValue={month || ""} required>
            <option value="" disabled>{text.chooseMonth}</option>
            {text.scheduleMonths.map((monthName, index) => {
              const monthNumber = String(index + 1).padStart(2, "0");
              return <option key={monthNumber} value={monthNumber}>{monthName}</option>;
            })}
          </select>
        </label>
        <label>
          {text.scheduleYear}
          <input name={name + "_year"} type="number" min="1" max="9999" inputMode="numeric"
            defaultValue={year || undefined} required />
        </label>
      </div>
      <label className="trip-time-field">
        {text.scheduleTime}
        <input name={name + "_time"} type="time" defaultValue={initialTime} required />
      </label>
    </fieldset>
  );
}

function TripForm({ trip, text, typeSupported, onSave, cancelTo }) {
  const [isSaving, setIsSaving] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [saveError, setSaveError] = useState(null);
  const minimumCapacity = Math.max(1, trip?.current_participants ?? 0);
  const initialStartInput = formatDateTimeForInput(trip?.starts_at);
  const initialEndInput = formatDateTimeForInput(trip?.ends_at);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSaving) return;

    setValidationError("");
    setSaveError(null);
    const formData = new FormData(event.currentTarget);
    const startInput = readDateTime(formData, "start");
    const endInput = readDateTime(formData, "end");
    // Keep the original timestamps when the organizer leaves those fields unchanged.
    const keepStartTime = trip && startInput === initialStartInput;
    const keepEndTime = trip && endInput === initialEndInput;
    const startDate = new Date(keepStartTime ? trip.starts_at : startInput);
    const endDate = new Date(keepEndTime ? trip.ends_at : endInput);
    const tripType = formData.get("trip_type");
    const values = {
      title: formData.get("title").trim(),
      location: formData.get("location").trim() || null,
      max_participants: Number(formData.get("max_participants")),
      description: formData.get("description").trim(),
    };

    if (!values.title || (!trip && !values.location) || (typeSupported && tripType && !tripTypes.includes(tripType))
      || !Number.isInteger(values.max_participants) || values.max_participants > 2147483647) {
      setValidationError("invalidFields");
      return;
    }
    if (!startInput || !endInput || !Number.isFinite(startDate.getTime()) || !Number.isFinite(endDate.getTime())) {
      setValidationError("invalidScheduleDate");
      return;
    }
    if (!(endDate > startDate)) {
      setValidationError("invalidSchedule");
      return;
    }
    if (values.max_participants < minimumCapacity) {
      setValidationError("invalidCapacity");
      return;
    }

    values.starts_at = keepStartTime ? trip.starts_at : startDate.toISOString();
    values.ends_at = keepEndTime ? trip.ends_at : endDate.toISOString();
    if (typeSupported && tripType) values.trip_type = tripType;

    setIsSaving(true);
    try {
      await onSave(values);
    } catch (error) {
      setSaveError(error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="trip-form" onSubmit={handleSubmit}>
      <fieldset disabled={isSaving}>
        <label>
          {text.title}
          <input name="title" dir="auto" defaultValue={trip?.title} maxLength={120} required />
        </label>
        <label>
          {text.location}
          <input name="location" dir="auto" defaultValue={trip?.location ?? ""} maxLength={160} required={!trip} />
        </label>
        <div className="trip-schedule trip-form-wide">
          <p className="trip-schedule-help">{text.localTime}</p>
          <TripScheduleFields name="start" heading={text.starts} initialDateTime={initialStartInput} text={text} />
          <TripScheduleFields name="end" heading={text.ends} initialDateTime={initialEndInput} text={text} />
        </div>
        {typeSupported ? (
          <label>
            {text.type}
            <select name="trip_type" defaultValue={trip?.trip_type ?? ""} required={!trip || Boolean(trip.trip_type)}>
              <option value="" disabled={!trip || Boolean(trip.trip_type)}>{text.chooseType}</option>
              {tripTypes.map((type) => <option key={type} value={type}>{text.types[type]}</option>)}
            </select>
          </label>
        ) : <p className="trip-form-wide">{text.typePending}</p>}
        <label>
          {text.maxParticipants}
          <input name="max_participants" type="number" min={minimumCapacity} max="2147483647"
            step="1" defaultValue={trip?.max_participants ?? 1} required />
        </label>
        <label className="trip-form-wide">
          {text.description} <small>({text.optional})</small>
          <textarea name="description" dir="auto" defaultValue={trip?.description} maxLength={2000} rows={4} />
        </label>
      </fieldset>

      {validationError && <p className="trip-message trip-error" role="alert">{text[validationError]}</p>}
      {saveError && <p className="trip-message trip-error" role="alert">{getActionErrorMessage(saveError, text, "save")}</p>}
      <div className="trip-actions">
        <button className="trip-button" type="submit" disabled={isSaving}>
          {isSaving ? text.working : trip ? text.save : text.create}
        </button>
        {!isSaving && <Link className="trip-button trip-secondary" to={cancelTo}>{text.cancel}</Link>}
      </div>
    </form>
  );
}

export default TripForm;
