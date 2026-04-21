import helper from "../mics/helpers";

export default async function getNotifications() {
    try {
        var res = await helper.getMethod("/student/secure/notifications");
        var data = res.data;
        return data;
    } catch (error) {
        console.log( error.message );
        alert(error.message);
        return null;
    }
}