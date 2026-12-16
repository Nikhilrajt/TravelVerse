import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { adminLogout } from "../adminRedux/slices/adminAuthSlice";

function AdminLogoutConfirmation() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = location.state?.from || "/admin/dashboard";

    function handleConfirmLogout() {
        dispatch(adminLogout());
        navigate("/admin/login", { replace: true });
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
            <section className="w-full max-w-md border border-stone-200 bg-white p-7 text-center shadow-sm sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Admin account</p>
                <h1 className="mt-3 font-serif text-3xl font-medium text-stone-900">Log out?</h1>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                    Are you sure you want to log out of the TravelVerse admin panel?
                </p>
                <div className="mt-7 flex flex-col-reverse justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => navigate(returnTo)}
                        className="min-h-11 rounded-md border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirmLogout}
                        className="min-h-11 rounded-md border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-100"
                    >
                        Yes, log out
                    </button>
                </div>
            </section>
        </main>
    );
}

export default AdminLogoutConfirmation;
