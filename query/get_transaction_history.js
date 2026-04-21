
import helper from "../mics/helpers";

export default async function getTransactionHistory() {
    try {
        var res = await helper.getMethod("/student/secure/recharge/all");
        var data = res.data;

        console.log("===>student", res)
        return data;
    } catch (error) {
        console.log(error.message);
        alert(error.message);
        return null;
    }
}