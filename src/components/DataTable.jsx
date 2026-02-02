export default function DataTable() {
  return (
    <div style={{ marginTop: "40px" }}>
      <h3>User List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Aman</td>
            <td>Admin</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Rahul</td>
            <td>User</td>
            <td>Inactive</td>
          </tr>
          <tr>
            <td>Neha</td>
            <td>User</td>
            <td>Active</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
