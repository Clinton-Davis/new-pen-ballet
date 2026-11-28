<template>
  <div class="timetable-wrap">
    <table class="tt_timetable">
      <thead>
        <tr class="row_gray">
          <th></th>
          <th v-for="day in days" :key="day">{{ day }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in timetable" :key="row[0]" :style="index % 2 === 0 ? { background: '#fbf9f9' } : null">
          <td class="tt_hours_column">{{ row[0] }}</td>
          <td v-for="(cell, cellIndex) in row.slice(1)" :key="days[cellIndex] + cell" class="event" :style="{ color: '#000' }">
            <div v-if="cell" class="event_container">
              <span class="event_header">{{ cell }}</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { days, timetable } from "../data/content.js";
</script>
