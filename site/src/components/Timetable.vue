<template>
  <div class="timetable-wrap">
    <table class="tt_timetable schedule-grid">
      <thead>
        <tr>
          <th v-for="day in days" :key="day.name">{{ day.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row" :class="{ 'is-alt': row % 2 === 0 }">
          <td v-for="day in days" :key="day.name">
            <div v-if="day.classes[row]" class="event_container">
              <span class="event_header">{{ day.classes[row].name }}</span>
              <span class="event_time">{{ day.classes[row].time }}</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="schedule-stack">
      <section v-for="day in days" :key="day.name" class="schedule-stack-day">
        <h3>{{ day.name }}</h3>
        <div v-for="cls in day.classes" :key="cls.name + cls.time" class="schedule-stack-row">
          <span class="event_header">{{ cls.name }}</span>
          <span class="event_time">{{ cls.time }}</span>
        </div>
      </section>
    </div>
    <p v-for="(note, index) in notes" :key="index" class="schedule-note">{{ note }}</p>
  </div>
</template>

<script setup>
import { computed } from "vue";
// The school keeps class times in this text file, so the table follows that list.
import scheduleText from "../schedules/Fish_Hoek_Class_Schedule.txt?raw";

const dayNames = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];

function parseSchedule(text) {
  const notes = [];
  const days = [];
  let current = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    if (dayNames.includes(line.toUpperCase())) {
      const name = line.charAt(0).toUpperCase() + line.slice(1).toLowerCase();
      current = { name, classes: [] };
      days.push(current);
      continue;
    }

    if (!current) {
      if (!/^fish hoek classes$/i.test(line)) notes.push(line);
      continue;
    }

    const parts = line.split("|");
    if (parts.length < 2) continue;
    current.classes.push({
      name: parts[0].trim(),
      time: parts.slice(1).join("|").trim(),
    });
  }

  return { notes, days };
}

const schedule = parseSchedule(scheduleText);
const notes = schedule.notes;
const days = schedule.days;
const rows = computed(() => {
  const count = Math.max(0, ...days.map((day) => day.classes.length));
  return Array.from({ length: count }, (_, index) => index);
});
</script>
