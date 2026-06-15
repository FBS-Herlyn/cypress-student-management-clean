import { useMemo, useState } from "react";
import {
  Archive,
  CheckCircle2,
  X,
  Edit,
  GraduationCap,
  LogOut,
  Plus,
  RefreshCcw,
  Search,
  Trash2,
} from "lucide-react";

const defaultStudents = [
  {
    id: 1,
    name: "Alex Reyes",
    course: "Computer Science",
    year: "1st Year",
    status: "active",
  },
  {
    id: 2,
    name: "Mia Santos",
    course: "Business Management",
    year: "2nd Year",
    status: "active",
  },
  {
    id: 3,
    name: "Noah Patel",
    course: "Information Technology",
    year: "3rd Year",
    status: "archived",
  },
];

const emptyForm = { name: "", course: "", year: "1st Year" };

export default function StudentRecords({ onLogout }) {
  const [students, setStudents] = useState(defaultStudents);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("active");
  const [query, setQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const visibleStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesStatus = filter === "all" || student.status === filter;
      const matchesSearch =
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.course.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [students, filter, query]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.course.trim()) return;

    if (editingId) {
      setStudents((current) =>
        current.map((student) =>
          student.id === editingId ? { ...student, ...form } : student,
        ),
      );
      setEditingId(null);
    } else {
      setStudents((current) => [
        ...current,
        { id: Date.now(), ...form, status: "active" },
      ]);
    }
    setForm(emptyForm);
    setIsFormOpen(false);
  }

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  }

  function startEdit(student) {
    setEditingId(student.id);
    setForm({ name: student.name, course: student.course, year: student.year });
    setIsFormOpen(true);
  }

  function changeStatus(id, status) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, status } : student,
      ),
    );
  }

  function deleteStudent(id) {
    setStudents((current) => current.filter((student) => student.id !== id));
  }

  function requestArchive(student) {
    setConfirmation({
      title: "Archive Student",
      body: `Are you sure you want to archive ${student.name}?`,
      confirmLabel: "Archive",
      onConfirm: () => changeStatus(student.id, "archived"),
    });
  }

  function requestDelete(student) {
    setConfirmation({
      title: "Delete Student",
      body: `Are you sure you want to delete ${student.name}? This will remove the record from the list.`,
      confirmLabel: "Delete",
      danger: true,
      onConfirm: () => deleteStudent(student.id),
    });
  }

  function confirmAction() {
    confirmation.onConfirm();
    setConfirmation(null);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup compact">
          <span className="brand-icon">
            <GraduationCap size={26} />
          </span>
          <div>
            <p>Student Management System</p>
            <h1>Student Records</h1>
          </div>
        </div>
        <button
          data-cy="logout"
          className="icon-button text-button"
          onClick={onLogout}
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      <section className="toolbar" aria-label="Student filters">
        <div className="searchbox">
          <Search size={18} />
          <input
            data-cy="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search students or course"
          />
        </div>
        <div className="segments">
          {["active", "archived", "all"].map((status) => (
            <button
              data-cy={`filter-${status}`}
              className={filter === status ? "selected" : ""}
              key={status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <button
          data-cy="open-create-student"
          className="primary-button toolbar-action"
          onClick={openCreateModal}
        >
          <Plus size={18} /> Add Student
        </button>
      </section>

      <section className="content-grid records-only">
        <section className="records" aria-label="Student list">
          {visibleStudents.map((student) => (
            <article
              data-cy="student-card"
              className="student-card"
              key={student.id}
            >
              <div>
                <h3>{student.name}</h3>
                <p>
                  {student.course} - {student.year}
                </p>
                <span className={`status ${student.status}`}>
                  {student.status}
                </span>
              </div>
              <div className="actions">
                <button
                  data-cy={`edit-${student.id}`}
                  title="Edit"
                  onClick={() => startEdit(student)}
                >
                  <Edit size={17} />
                </button>
                {student.status === "active" ? (
                  <button
                    data-cy={`archive-${student.id}`}
                    title="Archive"
                    onClick={() => requestArchive(student)}
                  >
                    <Archive size={17} />
                  </button>
                ) : (
                  <button
                    data-cy={`restore-${student.id}`}
                    title="Restore"
                    onClick={() => changeStatus(student.id, "active")}
                  >
                    <RefreshCcw size={17} />
                  </button>
                )}
                <button
                  data-cy={`delete-${student.id}`}
                  title="Delete"
                  onClick={() => requestDelete(student)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
          {!visibleStudents.length && (
            <p data-cy="empty-state" className="empty-state">
              No students found.
            </p>
          )}
        </section>
      </section>

      {isFormOpen && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-panel" role="dialog" aria-modal="true">
            <div className="modal-header">
              <h2>{editingId ? "Update Student" : "Create Student"}</h2>
              <button
                className="icon-only"
                title="Close"
                type="button"
                onClick={() => setIsFormOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form className="student-form modal-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  data-cy="student-name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Student name"
                />
              </label>
              <label>
                Course
                <input
                  data-cy="student-course"
                  value={form.course}
                  onChange={(event) =>
                    setForm({ ...form, course: event.target.value })
                  }
                  placeholder="Course name"
                />
              </label>
              <label>
                Year Level
                <select
                  data-cy="student-year"
                  value={form.year}
                  onChange={(event) =>
                    setForm({ ...form, year: event.target.value })
                  }
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </label>
              <button
                data-cy="save-student"
                className="primary-button"
                type="submit"
              >
                {editingId ? <CheckCircle2 size={18} /> : <Plus size={18} />}
                {editingId ? "Update Student" : "Create Student"}
              </button>
            </form>
          </section>
        </div>
      )}

      {confirmation && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="modal-panel confirm-panel"
            role="dialog"
            aria-modal="true"
          >
            <h2>{confirmation.title}</h2>
            <p>{confirmation.body}</p>
            <div className="modal-actions">
              <button
                data-cy="cancel-confirmation"
                className="ghost-button"
                type="button"
                onClick={() => setConfirmation(null)}
              >
                Cancel
              </button>
              <button
                data-cy="confirm-action"
                className={`primary-button ${confirmation.danger ? "danger-button" : ""}`}
                type="button"
                onClick={confirmAction}
              >
                {confirmation.confirmLabel}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
