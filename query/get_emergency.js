
import helper from "../mics/helpers";

export default async function getEmergency() {
    try {
        var res = await helper.getMethod("/student/secure/emergency");
        var data = res.data;
        return data;
    } catch (error) {
        console.log( error.message );
        alert(error.message);
        return null;
    }
}