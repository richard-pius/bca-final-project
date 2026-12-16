import axios from "axios";

export const commonAPI = async (httpMethod, URL, reqbody) => {
    let reqconfig = {
        method: httpMethod,
        url: URL,
        headers: {"content-Type": "application/json"},
        data: reqbody
    }

    return await axios (reqconfig).then((res) => {
        return res
    }).catch(err => {
        return err
    })
}