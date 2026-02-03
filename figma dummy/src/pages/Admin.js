function Admin() {
  return (
    <div className="content">
      <h2>Admin Panel</h2>

      <table>
        <tr>
          <th>User</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
        <tr>
          <td>Rahul</td>
          <td>Pending</td>
          <td><button>Approve</button></td>
        </tr>
      </table>
    </div>
  );
}

export default Admin;