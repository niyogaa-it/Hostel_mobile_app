import helper from "../mics/helpers";

export async function getLaundry() {
  try {
    var res = await helper.getMethod("/student/secure/laundry");
    var data = res.data;
    return data;
  } catch (error) {
    console.log(error.message);
    alert(error.message);
    return null;
  }
}

export async function getLaundryToken() {
  try {
    var res = await helper.getMethod("/student/secure/laundry/get_token");
    var data = res.data;
    return data;
  } catch (error) {
    console.log(error.message);
    alert(error.message);
    return null;
  }
}
