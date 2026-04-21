
import helper from "../mics/helpers";

export default async function getWaterCan() {
    try {
        var res = await helper.getMethod("/student/secure//water/can");
        var data = res.data;
        return data;
    } catch (error) {
        console.log( error.message );
        alert(error.message);
        return null;
    }
}