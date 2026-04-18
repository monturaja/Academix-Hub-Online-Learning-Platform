import { coursesData } from "@/data/dummydata";

export async function getCourses() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return coursesData;
}

export async function getCourseById(id) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return coursesData.find((course) => course.id === id) || null;
}
