db.people.aggregate([

  { $unwind: "$roles" },

  { $match: { "roles.current": 1 } },

  {
    $group: {
      _id: { state: "$roles.state", gender: "$gender" },
      count: { $sum: 1 }
    }
  },

  {
    $group: {
      _id: "$_id.state",
      M: {
        $sum: {
          $cond: [{ $eq: ["$_id.gender", "M"] }, "$count", 0]
        }
      },
      F: {
        $sum: {
          $cond: [{ $eq: ["$_id.gender", "F"] }, "$count", 0]
        }
      }
    }
  },

  {
    $project: {
      _id: 0,
      state: "$_id",
      M: 1,
      F: 1
    }
  },

  { $sort: { state: 1 } }
])
