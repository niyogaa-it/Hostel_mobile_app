
import helper from "../mics/helpers";

export default async function getStudentDetails() {
    try {
        var res = await helper.getMethod("/student/secure/profile");
        var data = res.data;
        return data;
    } catch (error) {
        console.log( error.message );
        alert(error.message);
        return null;
    }
}