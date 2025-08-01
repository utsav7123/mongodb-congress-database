var comm = db.committees.findOne({ _id: "HSII" });
var sub = comm.subcommittees.find(sc => sc.displayname === "Energy and Mineral Resources");
var rankingMember = sub.members.find(m => m.role === "Ranking Member");
db.people.findOne({ _id: rankingMember.id });
