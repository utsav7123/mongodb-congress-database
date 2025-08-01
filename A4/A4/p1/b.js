db.people.find({
  birthday: { $gt: new Date("1989-04-24") },
  "roles.current": 1
})
