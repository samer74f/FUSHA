import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "../../components/auth/useAuth";
import TripCard from "../../components/trips/TripCard";
import TripFilters from "../../components/trips/TripFilters";
import { TripLoadError } from "../../components/trips/TripMessages";
import { tripText } from "../../components/trips/tripText";
import { getTrips } from "../../services/tripService";
import CreateTrip from "./CreateTrip";
import EditTrip from "./EditTrip";
import TripDetails from "./TripDetails";
import "./Trips.css";

function TripList({ text, language, user }) {
  const location = useLocation();
  const userId = user?.id;
  const sessionLoading = user === undefined;
  const [tripsResult, setTripsResult] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    if (sessionLoading) return;
    let active = true;
    getTrips(userId).then(
      (trips) => { if (active) setTripsResult({ trips, userId }); },
      (error) => { if (active) setTripsResult({ error, userId }); },
    );
    return () => { active = false; };
  }, [retryCount, sessionLoading, userId]);

  function retry() {
    setTripsResult(null);
    setRetryCount(retryCount + 1);
  }

  const searchTerm = search.trim().toLocaleLowerCase(language);
  const currentTripsResult = tripsResult?.userId === userId ? tripsResult : null;
  const trips = currentTripsResult?.trips ?? [];
  const visibleTrips = trips.filter((trip) => (
    (!type || trip.trip_type === type)
    && [trip.title, trip.location ?? ""].some((value) => value.toLocaleLowerCase(language).includes(searchTerm))
  ));

  return (
    <>
      <header className="trips-header">
        <h1>{text.explore}</h1>
        <Link className="trip-button" to="/trips/new">{text.create}</Link>
      </header>

      {location.state?.notice && <p className="trip-message trip-success" role="status">{text[location.state.notice]}</p>}
      <TripFilters text={text} search={search} type={type} onSearch={setSearch} onType={setType}
        showType={trips.some((trip) => trip.typeSupported)} />

      {!currentTripsResult && <p className="trip-panel" role="status">{text.loading}</p>}
      {currentTripsResult?.error && <TripLoadError error={currentTripsResult.error} text={text} fallback="load" onRetry={retry} />}
      {currentTripsResult?.trips && visibleTrips.length === 0 && <p className="trip-panel">{trips.length ? text.noMatches : text.empty}</p>}
      <div className="trips-list">
        {visibleTrips.map((trip) => <TripCard key={trip.id} trip={trip} text={text} language={language} />)}
      </div>
    </>
  );
}

function Trips({ language, loginPath }) {
  const location = useLocation();
  const { user, loading } = useAuth();
  const text = tripText[language];
  const pageProps = { text, language, loginPath, user: loading ? undefined : user };

  return (
    <section className="trips-page" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="trips-content">
        <div className="trip-toolbar">
          <Link className="trip-brand" to="/trips">{language === "ar" ? "فُسحة" : "FUSHA"}</Link>
        </div>
        <Routes key={location.pathname}>
          <Route index element={<TripList {...pageProps} />} />
          <Route path="new" element={<CreateTrip {...pageProps} />} />
          <Route path=":tripId" element={<TripDetails {...pageProps} />} />
          <Route path=":tripId/edit" element={<EditTrip {...pageProps} />} />
          <Route path="*" element={<Navigate to="/trips" replace />} />
        </Routes>
      </div>
    </section>
  );
}

export default Trips;
