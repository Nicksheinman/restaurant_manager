import api from "../../api";

const RestarauntGet= async (restarauntId)=>{
    const response=await api.get(`/reservation/getMap/${restarauntId}/`)
    return response.data
}


export default RestarauntGet