var nyPeople = db.people.find({
  "roles": { $elemMatch: { state: "NY", current: 1 } }
}, { _id: 1, name: 1 }).toArray();
var committeeIds = new Set();
db.committees.find().forEach(comm => {
  if (comm.members) {
    comm.members.forEach(m => committeeIds.add(m.id));
  }
  if (comm.subcommittees) {
    comm.subcommittees.forEach(sub => {
      if (sub.members) {
        sub.members.forEach(m => committeeIds.add(m.id));
      }
    });
  }
});
var nyNotOnCommittee = nyPeople.filter(p => !committeeIds.has(p._id));
nyNotOnCommittee
  .map(p => ({ name: p.name }))
  .sort((a, b) => a.name.localeCompare(b.name));
