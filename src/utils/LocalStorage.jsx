const employees = [
  {
    id: 1,
    firstName: "Ali",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Create and submit the monthly sales report.",
        date: "2026-06-25",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client Meeting",
        description: "Attend meeting with client regarding project updates.",
        date: "2026-06-24",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Update CRM",
        description: "Update customer records in CRM system.",
        date: "2026-06-26",
        category: "Administration",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 2,
    firstName: "Ahmed",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "Fix Login Bug",
        description: "Resolve authentication issue reported by users.",
        date: "2026-06-24",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review pull requests from junior developers.",
        date: "2026-06-25",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "API Documentation",
        description: "Write documentation for the new API endpoints.",
        date: "2026-06-27",
        category: "Documentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Performance Optimization",
        description: "Improve database query performance.",
        date: "2026-06-28",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 3,
    firstName: "Usman",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        title: "Design Homepage",
        description: "Create UI design for new homepage.",
        date: "2026-06-24",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Branding",
        description: "Refresh brand colors and typography.",
        date: "2026-06-25",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create Icons",
        description: "Design icon set for dashboard.",
        date: "2026-06-26",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Prototype Mobile App",
        description: "Build interactive mobile app prototype.",
        date: "2026-06-29",
        category: "UX/UI",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 4,
    firstName: "Hassan",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        title: "Recruit Developer",
        description: "Screen candidates for developer position.",
        date: "2026-06-24",
        category: "HR",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Employee Training",
        description: "Conduct onboarding training session.",
        date: "2026-06-26",
        category: "HR",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Update Policies",
        description: "Revise company leave policies.",
        date: "2026-06-27",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 5,
    firstName: "Bilal",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "Inventory Audit",
        description: "Check warehouse inventory records.",
        date: "2026-06-24",
        category: "Operations",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Supplier Follow-up",
        description: "Contact suppliers regarding delayed shipment.",
        date: "2026-06-25",
        category: "Operations",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Quality Inspection",
        description: "Inspect incoming inventory quality.",
        date: "2026-06-26",
        category: "Operations",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Warehouse Report",
        description: "Prepare weekly warehouse report.",
        date: "2026-06-28",
        category: "Reporting",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Stock Reconciliation",
        description: "Match physical stock with system records.",
        date: "2026-06-30",
        category: "Inventory",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 100,
    firstName: "Admin",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  if (!localStorage.getItem('employees')) {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  if (!localStorage.getItem('admin')) {
    localStorage.setItem('admin', JSON.stringify(admin));
  }
};

export const getLocalStorage = () => {
  const employeesData = JSON.parse(localStorage.getItem('employees') || 'null') || employees;
  const adminData = JSON.parse(localStorage.getItem('admin') || 'null') || admin;
  return { employees: employeesData, admin: adminData };
}