import helper from "../mics/helpers";

export async function getFeedback() {
  try {
    var res = await helper.getMethod("/student/secure/feedback");
    var data = res.data;
    return data;
  } catch (error) {
    console.log(error.message);
    alert(error.message);
    return null;
  }
}

export async function getRules() {
  try {
    var res = await helper.getMethod("/student/secure/attendance");
    var data = res.data;
    return data;
  } catch (error) {
    console.log(error.message);
    alert(error.message);
    return null;
  }
}
