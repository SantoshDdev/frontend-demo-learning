
import { useState } from "react";
import { getEmployees, addEmployee } from "./services/api";

function App() {
    const [employees, setEmployees] = useState([]);
    const [token, setToken] = useState("");
    const [connected, setConnected] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: ""
    });

    async function loadEmployees() {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const data = await getEmployees(token);

            setEmployees(data);
            setConnected(true);
            setMessage("Backend connected successfully!");

        } catch (err) {
            setConnected(false);
            setEmployees([]);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {
            const response = await addEmployee(form, token);

            setForm({
                name: "",
                email: "",
                department: ""
            });

            setMessage(response.message);

            const updatedEmployees = await getEmployees(token);
            setEmployees(updatedEmployees);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-100">

            <header className="bg-white border-b border-slate-200">
                <div className="max-w-5xl mx-auto px-6 py-5">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Employee Management
                    </h1>

                    <p className="text-slate-500 text-sm mt-1">
                        React + Express + MySQL
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto p-6 space-y-6">

                {/* Backend connection */}
                <section className="bg-white rounded-xl shadow-sm p-6">

                    <h2 className="font-semibold text-lg mb-4">
                        Backend Connection
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="password"
                            value={token}
                            onChange={(e) => {
                                setToken(e.target.value);
                                setConnected(false);
                                setEmployees([]);
                                setMessage("");
                                setError("");
                            }}
                            placeholder="Enter demo access token"
                            aria-label="Demo access token"
                            className="flex-1 border border-slate-300
                            rounded-lg px-4 py-3"
                        />

                        <button
                            onClick={loadEmployees}
                            disabled={loading || !token}
                            className="bg-blue-600 text-white rounded-lg
                            px-6 py-3 hover:bg-blue-700
                            disabled:opacity-50"
                        >
                            {loading ? "Connecting..." : "Connect"}
                        </button>
                    </div>

                    <p className={`mt-3 text-sm ${
                        connected
                            ? "text-green-600"
                            : "text-slate-500"
                    }`}>
                        {connected
                            ? "● Backend connected"
                            : "● Backend disconnected"}
                    </p>
                </section>

                {/* Messages */}
                {message && (
                    <div role="status"
                        className="bg-green-100 text-green-800
                        p-4 rounded-lg">
                        {message}
                    </div>
                )}

                {error && (
                    <div role="alert"
                        className="bg-red-100 text-red-800
                        p-4 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Employee form */}
                <section className="bg-white rounded-xl shadow-sm p-6">

                    <h2 className="text-lg font-semibold mb-5">
                        Add Employee
                    </h2>

                    <form onSubmit={handleSubmit}
                        className="grid grid-cols-1
                        md:grid-cols-2 gap-4">

                        <div>
                            <label htmlFor="name"
                                className="block text-sm font-medium mb-2">
                                Full Name
                            </label>

                            <input
                                id="name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter employee name"
                                maxLength={100}
                                required
                                className="w-full border border-slate-300
                                rounded-lg px-4 py-3"
                            />
                        </div>

                        <div>
                            <label htmlFor="email"
                                className="block text-sm font-medium mb-2">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="name@example.com"
                                maxLength={150}
                                required
                                className="w-full border border-slate-300
                                rounded-lg px-4 py-3"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="department"
                                className="block text-sm font-medium mb-2">
                                Department
                            </label>

                            <input
                                id="department"
                                name="department"
                                value={form.department}
                                onChange={handleChange}
                                placeholder="Enter department"
                                maxLength={100}
                                required
                                className="w-full border border-slate-300
                                rounded-lg px-4 py-3"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !connected}
                            className="md:col-span-2 bg-blue-600
                            hover:bg-blue-700 text-white
                            rounded-lg py-3 font-medium
                            disabled:opacity-50"
                        >
                            {loading ? "Processing..." : "+ Add Employee"}
                        </button>

                    </form>
                </section>

                {/* Employee table */}
                <section className="bg-white rounded-xl shadow-sm p-6">

                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-semibold">
                            Employee Directory ({employees.length})
                        </h2>

                        <button
                            onClick={loadEmployees}
                            disabled={loading || !connected}
                            className="text-blue-600 font-medium
                            disabled:opacity-50"
                        >
                            Refresh
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-100 text-slate-600">
                                <tr>
                                    <th className="p-3">ID</th>
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Department</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.length === 0 ? (
                                    <tr>
                                        <td colSpan="4"
                                            className="p-6 text-center
                                            text-slate-500">
                                            {connected
                                                ? "No employees found"
                                                : "Connect to load employees"}
                                        </td>
                                    </tr>
                                ) : (
                                    employees.map((employee) => (
                                        <tr
                                            key={employee.id}
                                            className="border-b border-slate-100"
                                        >
                                            <td className="p-3">
                                                {employee.id}
                                            </td>

                                            <td className="p-3 font-medium">
                                                {employee.name}
                                            </td>

                                            <td className="p-3">
                                                {employee.email}
                                            </td>

                                            <td className="p-3">
                                                {employee.department}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>

                        </table>
                    </div>
                </section>

            </main>
        </div>
    );
}

export default App;
