export const permissions = {
   director: {
      users:      true,
      employees:  true,
      allTasks:   true,
      reports:    true,
      analytics:  true,
   },
   manager: {
      users:      false,
      employees:  true,
      allTasks:   true,
      reports:    true,
      analytics:  true,
   },
   teamlead: {
      users:      false,
      employees:  false,
      allTasks:   false,
      reports:    true,
      analytics:  false,
   },
   executive: {
      users:      false,
      employees:  false,
      allTasks:   false,
      reports:    false,
      analytics:  false,
   },
}

export type Role = keyof typeof permissions