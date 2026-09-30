import helper from "../mics/helpers";

export default async function getAnnouncement() {
  try {
    const res = await helper.getMethod("/student/secure/announcement");
    return res.data;
  } catch (error) {
    console.log(error.message);
    return null;
  }
}
