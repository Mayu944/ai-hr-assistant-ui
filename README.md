# AI HR Assistant UI

Angular frontend for the AI HR Assistant demo. Provides employee list, search, pagination, create, update, and delete functionality.

## Quick start

Prerequisites:
- Node.js 18+ and npm
- Backend API running at `https://localhost:7138` (self-signed certificate may need trusting locally)

Install dependencies:

```bash
npm install
```

Run development server:

```bash
# default port 4200; if in use you can pick another, e.g. 4201
npm start
# or explicitly
npx ng serve --port 4201
```

Open http://localhost:4200/ (or the port you used).

## API contract (expected)

- GET `/api/Employee`
	- Optional query params: `page`, `pageSize`, `search`
	- Preferred response for pagination:

```json
{ "items": [ /* Employee[] */ ], "total": 123 }
```

	- The UI also accepts a plain array response for simple search:

```json
[ { "id": 6, "firstName": "maya", "lastName": "...", "salary": 67000, "department": "HR" } ]
```

- POST `/api/Employee` - create employee (returns created `Employee`).
- PATCH `/api/Employee/{id}` - update partial employee (returns updated `Employee`).
- DELETE `/api/Employee/{id}` - delete employee (204 or empty body expected).

If your API uses different param names or response shapes, update the service in `src/app/employees/service/employee.service.ts`.

## Files changed / important locations
- `src/app/employees/service/employee.service.ts` (GET with paging/search, PATCH, DELETE)
- `src/app/employees/employee-list/employee-list.component.ts` (search, pagination, delete handlers)
- `src/app/employees/employee-list/employee-list.component.html` (template + controls)
- `src/app/employees/employee-form/employee-form.component.ts` (create/update form)

## How to test

1. Start frontend and backend.
2. Open the Employees view.
3. Use the Search box (type `maya` and press Enter) — the UI accepts either array responses or `{items,total}` responses.
4. Change page size or click page numbers (requires backend to return `total` for multiple pages).
5. Click `Delete` to verify DELETE `/api/Employee/{id}`.

## Next improvements (optional)
- Add debounce for search input to reduce requests while typing.
- Normalize API responses in the service so components always receive `{ items, total }`.
- Wire edit flow: populate the `EmployeeFormComponent` with an employee for updates and call `PATCH`.

If you'd like any of those, tell me which and I'll add them.
