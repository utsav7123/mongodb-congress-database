db.people.aggregate([
  // Unwind roles to filter for current roles only
  { $unwind: "$roles" },
  {
    $match: {
      gender: "F",
      "roles.current": 1,
      "roles.party": "Democrat"
    }
  },
  {
    $addFields: {
      age: { $subtract: [2025, { $year: "$birthday" }] }
    }
  },
  {
    $project: {
      _id: 0,
      name: 1,
      age: 1,
      state: "$roles.state",
      type: "$roles.type"
    }
  },
  { $sort: { age: -1, name: 1 } }
])
