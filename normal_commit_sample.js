// Simple patient queue used by the front desk (RPT-20 normal commit).
class PatientQueue {
  constructor() {
    this.items = [];
  }

  // Add a patient to the end of the queue.
  add(patient) {
    if (!patient || !patient.name) {
      throw new Error("A patient needs a name.");
    }
    this.items.push({ ...patient, addedAt: new Date() });
    return this.items.length;
  }

  // Take the next patient from the front of the queue.
  next() {
    return this.items.shift() || null;
  }

  size() {
    return this.items.length;
  }

  find(name) {
    return this.items.find((p) => p.name === name) || null;
  }

  remove(name) {
    const before = this.items.length;
    this.items = this.items.filter((p) => p.name !== name);
    return before !== this.items.length;
  }
}

function formatWaitTime(minutes) {
  if (minutes < 60) {
    return minutes + " min";
  }
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours + " h " + rest + " min";
}

module.exports = { PatientQueue, formatWaitTime };
