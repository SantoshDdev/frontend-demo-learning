
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function request(path, token, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "x-api-key": token,
            ...options.headers
        }
    });

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error(
            "Invalid server response. Check the backend connection."
        );
    }

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}

export function getEmployees(token) {
    return request("/api/employees", token);
}

export function addEmployee(employee, token) {
    return request("/api/employees", token, {
        method: "POST",
        body: JSON.stringify(employee)
    });
}
