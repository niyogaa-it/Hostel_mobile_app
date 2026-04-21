
import helper from "../mics/helpers";

export default async function getSubscription(type) {
    try {
        let res = await helper.postMethod("/student/secure/recharge/get", {
            "plan_type": type
        });

        let data = res.data;
        return data;
    } catch (error) {
        console.log(error.message);
        alert(error.message);
        return null;
    }
}

export async function getSubscribeMyPlanDetails(type) {
    try {
        let res = await helper.getMethod("/student/secure/recharge/get_my_plan");
        let data = res.data;

        console.log("api response", res.data)

     
        return data;
    } catch (error) {
       
        console.log(error.message);
        alert(error.message);
        return null;
    }
}

export async function getMonthlyPaymentDetails(type) {
    try {
        let res = await helper.getMethod("/student/secure/recharge/get_monthly_plan");
        let data = res.data;
        return data;
    } catch (error) {
        console.log(error.message);
        alert(error.message);
        return null;
    }
}