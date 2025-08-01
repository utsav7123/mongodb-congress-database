db.people.aggregate([
  // Only people with at least one sen role and at least one rep role
  {
    $match: {
      roles: { $elemMatch: { type: "sen", current: 1 } },
      "roles.type": "rep"
    }
  },
  {
    $project: {
      _id: 0,
      name: 1
    }
  },
  { $sort: { name: 1 } }
])
